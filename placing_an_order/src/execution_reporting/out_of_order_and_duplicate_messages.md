# Out-of-Order and duplicate messages

The central problem is that execution reports travel through asynchronous communication channels. Messages can be delayed, duplicated, or received in an unexpected order. A broker's Order Management System (OMS) must handle these situations without corrupting its order state, double-counting executions, or losing trade history.

To address this, OMS implementations typically employ mechanisms such as:

- **Message sequencing:** Ensuring that messages are processed in the correct order, often using [sequence numbers](./fix_message_sequence_numbers.md).
- **Duplicate detection:** Identifying and ignoring duplicate messages to prevent double-counting.
- **Buffering and reordering:** Temporarily storing out-of-order messages until missing messages arrive.
- **Reconciliation:** Periodically comparing the OMS state with exchange records to detect and correct discrepancies.

Incorrect message processing can lead to:

* Duplicate execution records.
* Incorrect cumulative executed quantities.
* Incorrect remaining order quantities.
* Inconsistent order statuses.
* Missing or incorrectly applied execution corrections and cancellations.

## Duplicate detection

FIX provides several mechanisms that help trading systems identify duplicate messages:

- **ExecID (tag 17):** Identifies an execution report event and can be used for application-level duplicate detection.
- **MsgSeqNum (tag 34):** Identifies a message's sequence position within a FIX session.
- **PossDupFlag (tag 43):** Indicates that a message may be a retransmission of a previously sent message.

A robust execution-report processor should recognize previously processed execution events and avoid applying them twice.

Importantly, `PossDupFlag` alone does not establish that a message is a duplicate. The receiving system must compare it against its previously processed messages.

## Out-of-Order Messages

An out-of-order message occurs when execution reports are processed in an order different from their original logical sequence.

For example, suppose an order for 500 shares receives three executions:

| Execution | ExecID | LastQty | CumQty | LeavesQty |
|-----------|--------|--------:|-------:|----------:|
| First | X001 | 100 | 100 | 400 |
| Second | X002 | 200 | 300 | 200 |
| Third | X003 | 200 | 500 | 0 |

The broker might receive or process the second report before the first report, particularly when messages arrive through different connections or are handled by asynchronous application components.

This can create inconsistencies if the OMS assumes that every incoming report represents a newer order state.

### Handling out-of-order reports

Trading systems can use several mechanisms to handle these situations:

- **Message sequence numbers:** Detect gaps and establish the transmission order within a FIX session.
- **Execution identifiers:** Associate reports with their corresponding execution events.
- **Cumulative quantities:** Compare the reported cumulative executed quantity against the broker's recorded order state.
- **Event history:** Preserve execution events and reconstruct the order state from the relevant events.
- **Reconciliation:** Compare internal execution records against venue records to identify inconsistencies.

A particularly important distinction is that FIX session ordering and business-event ordering are not necessarily equivalent. Reports from different venues or FIX sessions may require additional correlation and reconciliation.

## Message Loss and Recovery

Message loss occurs when a trading system fails to receive a message that was transmitted by another system.

For example, a broker might receive execution reports with session sequence numbers 101 and 103, but never receive message 102.

This indicates a potential gap in the FIX session.

### FIX recovery mechanisms

FIX provides session-level mechanisms for detecting and recovering missing messages:

| Mechanism | FIX message | Purpose |
|-----------|-------------|---------|
| Resend Request | `35=2` | Requests retransmission of missing messages. |
| Sequence Reset | `35=4` | Advances or resets the expected sequence number, including through a gap-fill procedure. |
| PossDupFlag | Tag 43 | Indicates that a message may have been retransmitted. |

When a sequence gap is detected, the receiving system can request the missing messages using a Resend Request.

The sending system can retransmit stored messages or use a Sequence Reset with Gap Fill when messages are intentionally skipped under FIX session rules.

After recovery, the broker must ensure that retransmitted execution reports are not applied twice.

## Processing Strategy

A reliable execution-report processor should distinguish between message delivery, event identification, and order-state updates.

A simplified processing workflow looks like this:

1. **Receive message:** Accept an incoming execution report.
2. **Validate session sequence:** Check the message sequence number and detect potential gaps.
3. **Identify the event:** Extract identifiers such as `ExecID`, `OrderID`, and `ClOrdID`.
4. **Check for duplicates:** Determine whether the execution event has already been processed.
5. **Validate the event:** Check its relationship to previously recorded executions, including corrections and cancellations.
6. **Update execution history:** Persist the event without losing the original reporting history.
7. **Recalculate order state:** Update cumulative quantities, remaining quantities, and order status.
8. **Reconcile when necessary:** Investigate unresolved gaps or inconsistencies against the venue's records.

### Important implementation considerations

- **Idempotency:** Processing the same report repeatedly should not create additional executions or otherwise change the resulting state after the first successful application.
- **Persistent event history:** Keep execution reports and their relationships rather than relying exclusively on the latest order status.
- **Transactional processing:** Persist the event and its corresponding state changes consistently.
- **Recovery:** Support retransmission and reconciliation after communication failures or application restarts.
- **Correction handling:** Do not simply discard every report that appears older than the current order state. An execution correction or cancellation may legitimately refer to an earlier execution.

**Key takeaway:** Reliable execution reporting requires more than receiving messages in sequence. Trading systems must detect duplicates, recover missing messages, correlate execution events, and maintain consistent order state even when communication or processing does not occur in the expected order.