# FIX message sequence numbers

FIX (Financial Information eXchange) uses message sequence numbers to maintain the order of communication between two connected trading systems.

Every FIX session maintains independent incoming and outgoing message sequence numbers. These numbers allow participants to detect missing messages, identify retransmissions, and recover communication after interruptions.

## Message Sequence Number

The `MsgSeqNum` field (tag 34) identifies the sequence position of a message within a FIX session.

For example:

| Message | MsgSeqNum | Description |
|---------|----------:|-------------|
| Logon | 1 | Session established |
| New Order Single | 2 | Client submits an order |
| Execution Report | 3 | Broker receives an acknowledgement |
| Execution Report | 4 | Broker receives an execution |
| Execution Report | 5 | Broker receives another execution |

Each direction of communication maintains its own sequence.

For example:
- Client → Broker: Client's outgoing sequence and broker's incoming sequence.
- Broker → Client: Broker's outgoing sequence and client's incoming sequence.

Sequence numbers are maintained independently for each FIX session.

## Detecting Missing Messages

When a FIX participant receives a message, it checks the `MsgSeqNum` against the next expected incoming sequence number.

Suppose a broker expects message 101 but receives message 103.

| Expected sequence | Received sequence | Result |
|---:|---:|---|
| 101 | 101 | Normal processing |
| 102 | 103 | Sequence gap detected |
| 102 | 104 | Further messages may be held while recovery is performed |

The missing message may contain important information, such as an order acknowledgement, execution report, or cancellation confirmation.

The receiving system must therefore recover the missing sequence before safely continuing normal processing.

## FIX Sequence Recovery

FIX provides specific session messages for recovering missing messages.

### Resend Request

`ResendRequest` (message type `35=2`) asks the other participant to retransmit messages within a specified sequence-number range.

Important fields:

| Field | Tag | Purpose |
|-------|---:|---------|
| `BeginSeqNo` | 7 | First sequence number requested |
| `EndSeqNo` | 16 | Last sequence number requested; zero means all subsequent messages |

For example:

```text
ResendRequest
-------------
MsgType:   2
BeginSeqNo: 101
EndSeqNo:   103
```

This requests retransmission of messages 101 through 103.

### PossDupFlag

`PossDupFlag` (tag 43) indicates that a message may be a retransmission of a previously transmitted message.

When retransmitting a previously sent application message, the sender:
- Preserves its original `MsgSeqNum`.
- Sets `PossDupFlag = Y`.
- Includes the original sending time in `OrigSendingTime` (tag 122).
- Provides a new `SendingTime` (tag 52) for the retransmission.

The receiver can use this information to recognize potential retransmissions and avoid processing the same business event twice.

### Sequence Reset and Gap Fill

`SequenceReset` (message type `35=4`) is used to advance the expected incoming sequence number.

It has two important applications:

- **Gap Fill:** Skips a range of sequence numbers when the corresponding messages are intentionally not retransmitted.
- **Reset:** Resets the sequence number, typically as part of session recovery or reinitialization under the agreed session rules.

A Gap Fill is commonly used when a sender no longer needs to retransmit certain administrative messages or messages that are otherwise not required by the receiver.

For example, suppose the receiver is expecting sequence number 101, but the sender has determined that messages 101 and 102 do not need to be retransmitted.

It can send a Sequence Reset with:

```text
SequenceReset
--------------
MsgType:      4
GapFillFlag:  Y
MsgSeqNum:    101
NewSeqNo:     103
```

The receiver advances its expected sequence number to 103.

A Gap Fill does not mean that an execution report was successfully delivered. It only indicates that the sequence-number range is being skipped according to FIX session rules.

## Sequence Numbers and Session Recovery

FIX participants maintain sequence-number state across temporary disconnections.

When a session reconnects, the participants compare their sequence-number state to determine whether messages are missing.

A typical recovery process:

1. The FIX connection is re-established.
2. Participants exchange Logon messages.
3. Each participant communicates its next expected incoming sequence number.
4. If a sequence gap exists, the receiving participant sends a Resend Request.
5. The sender retransmits the requested messages or uses Gap Fill where appropriate.
6. The participants resume normal message exchange.

The sequence-number state is normally persisted so that a temporary network interruption does not require the session to restart from sequence number 1.

## Sequence Numbers vs. Execution Identifiers

FIX sequence numbers and execution identifiers serve different purposes.

| Identifier | FIX tag | Scope | Purpose |
|------------|--------:|-------|---------|
| `MsgSeqNum` | 34 | FIX session | Identifies a message's position in the session sequence |
| `ExecID` | 17 | Execution-report context | Identifies an individual execution report event |
| `ClOrdID` | 11 | Client order | Identifies an order submitted by the client |
| `OrderID` | 37 | Order | Identifies an order assigned by the broker or venue |

For example, a session retransmission preserves the original `MsgSeqNum` and marks the message with `PossDupFlag`. A separate application message can refer to an earlier execution, such as when a correction uses `ExecRefID`, while having its own sequence number.

Conversely, a single order can produce multiple execution reports, each with its own `MsgSeqNum` and `ExecID`.

**Key takeaway:** FIX sequence numbers provide session-level message ordering and recovery. They help trading systems detect missing messages and recover communication without confusing message delivery with the identification of individual orders or executions.

## Review Questions

1. Why must FIX session sequence numbers be maintained independently in each communication direction?
2. How does a Resend Request differ from a Sequence Reset with Gap Fill?
3. Why does `PossDupFlag` require application-level duplicate handling rather than automatic rejection?
4. How can sequence recovery succeed even if an execution event was never processed correctly?