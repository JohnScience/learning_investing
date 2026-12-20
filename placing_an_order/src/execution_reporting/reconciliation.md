# Trade and Execution Reconciliation

## Overview

Reconciliation is the process of comparing records maintained by different trading systems and participants to ensure that they agree on the state and details of orders, executions, and resulting trade obligations.

In electronic stock trading, reconciliation helps identify discrepancies between records held by brokers, exchanges, execution venues, clearing organizations, and other intermediaries.

It is particularly important because a single order may pass through several systems, generate multiple executions, and produce multiple reports. Each system may maintain its own identifiers, timestamps, statuses, and transaction records.

Reconciliation helps establish whether all parties have recorded the same events and whether their records reflect the correct final state.

## What gets reconciled?

Reconciliation can take place at several levels.

| Reconciliation level | What is compared | Typical purpose |
|---|---|---|
| Order reconciliation | Order IDs, quantities, prices, and statuses | Ensure order states agree across systems |
| Execution reconciliation | Execution IDs, quantities, prices, and timestamps | Verify that reported fills agree |
| Trade reconciliation | Trade records and transaction details | Identify discrepancies in executed trades |
| Position reconciliation | Securities holdings and quantities | Verify resulting account positions |
| Cash reconciliation | Cash balances and settlement amounts | Verify financial obligations and movements |
| Clearing reconciliation | Trade obligations and clearing records | Ensure cleared transactions agree with trading records |

These levels are related but not interchangeable. For example, an execution may be correctly reported by a broker while a later clearing record contains a discrepancy.

## Order reconciliation

Order reconciliation compares order records across systems involved in the order lifecycle.

For example, a broker may maintain an order record while an exchange or another execution venue maintains its own corresponding record.

Relevant fields include:

- `ClOrdID` (tag 11): client-assigned order identifier.
- `OrderID` (tag 37): order identifier assigned by the broker or executing system.
- `OrigClOrdID` (tag 41): identifier of the previous client order when an order is replaced.
- `OrdStatus` (tag 39): current reported order status.
- `OrderQty` (tag 38): original or currently applicable order quantity, depending on the message context.
- `CumQty` (tag 14): cumulative quantity executed.
- `LeavesQty` (tag 151): quantity remaining to be executed.

A reconciliation process can detect situations such as:

- An order is marked as open in one system but canceled in another.
- One system records a replacement that another system has not recorded.
- The remaining quantity differs between systems.
- An order rejection or cancellation was not reflected in an upstream system.

Order reconciliation is particularly useful after communication interruptions, system failures, or incomplete message processing.

## Execution reconciliation

Execution reconciliation compares individual fills reported by different systems.

A single order can produce multiple executions. Each execution should be identifiable and traceable independently of the original order.

Common FIX fields include:

| FIX field | Tag | Purpose |
|---|---:|---|
| `ExecID` | 17 | Identifies an execution report event |
| `ExecRefID` | 19 | References an earlier execution report being corrected or canceled |
| `OrderID` | 37 | Identifies the associated order |
| `ClOrdID` | 11 | Identifies the client order |
| `LastQty` | 32 | Quantity filled by the reported execution |
| `LastPx` | 31 | Price of the reported execution |
| `CumQty` | 14 | Total quantity executed so far |
| `LeavesQty` | 151 | Remaining order quantity |

Execution reconciliation can identify:

- Missing execution reports.
- Duplicate execution records.
- Differences in execution quantities or prices.
- Executions associated with an unexpected order.
- Execution corrections or cancellations that were not reflected by all systems.

### Example

Suppose a customer submits an order to buy 100 shares.

The order is filled in two executions:

| Execution | ExecID | Quantity | Price |
|---|---|---:|---:|
| First fill | X001 | 60 | $10.04 |
| Second fill | X002 | 40 | $10.05 |
| **Total** | | **100** | |

The broker's records should reflect both executions, with a cumulative executed quantity of 100 shares.

If the exchange records both executions but the broker records only the first, reconciliation identifies a discrepancy:

| System | Recorded quantity |
|---|---:|
| Exchange | 100 |
| Broker | 60 |
| Difference | 40 |

The discrepancy indicates that the broker's execution records do not reflect the complete execution history.

It does not, by itself, establish why the discrepancy occurred. The missing execution report may have been lost, delayed, rejected, or omitted during processing.

## Trade corrections and cancellations

Reconciliation must account for execution corrections and cancellations.

An execution report can subsequently be corrected or canceled. Consequently, comparing only the original execution reports may produce an incorrect result.

A correction or cancellation is a new report event with its own `ExecID`. `ExecRefID` identifies the previous execution report to which it applies. See [Execution Corrections and Cancellations](execution_corrections_and_cancellations.md) for the FIX event types and correction chain.

A reconciliation process must account for the entire event history and determine the effective execution state rather than simply summing every reported execution.

For example:

1. An execution of 100 shares is reported under `ExecID=X001`.
2. A correction is reported under `ExecID=X002`, referencing `X001`.
3. The effective execution details must reflect the correction, not count both reports as separate fills.

This is important for avoiding duplicate quantities and incorrect trade totals.

## Session-level reconciliation

FIX session sequencing provides another layer of consistency.

Each FIX session maintains independent incoming and outgoing message sequence numbers using `MsgSeqNum` (tag 34).

Sequence numbers help counterparties detect missing messages and request retransmission.

However, session-level recovery and business-level reconciliation solve different problems:

| Mechanism | Purpose |
|---|---|
| FIX sequence numbers | Detect missing messages within a FIX session |
| ResendRequest | Request retransmission of missing messages |
| SequenceReset / Gap Fill | Advance the expected sequence when messages are intentionally not retransmitted |
| Execution reconciliation | Verify that execution records agree |
| Trade reconciliation | Verify that transaction records agree |

A successfully recovered FIX session does not necessarily mean that all business records are correct.

For example, a message may have been received and acknowledged at the session level but failed during application processing. Conversely, a Gap Fill may advance the session sequence without delivering an omitted execution report.

Therefore, systems may need application-level reconciliation even after successful FIX session recovery.

## How reconciliation is performed

The same general workflow applies to execution, clearing, and settlement reconciliation, although the records and responsible parties differ:

1. **Collect records:** Obtain relevant order, execution, trade, position, or cash records from the systems being compared.
2. **Normalize records:** Convert records into a comparable representation, accounting for different identifiers, formats, and conventions.
3. **Match records:** Associate corresponding records using identifiers and transaction attributes.
4. **Compare fields:** Check quantities, prices, statuses, timestamps, and other relevant values.
5. **Identify discrepancies:** Classify missing, duplicated, inconsistent, or unexpected records.
6. **Investigate discrepancies:** Determine whether the cause is delayed reporting, message loss, processing failure, incorrect data, or a legitimate correction.
7. **Resolve discrepancies:** Apply the appropriate operational correction or request clarification from the responsible participant.
8. **Verify resolution:** Repeat the comparison to ensure the resulting records agree.

### Matching records

Records may not share a single identifier across every system.

A reconciliation process may therefore use a combination of fields, such as:

- Order identifiers and execution identifiers.
- Trading account and instrument.
- Side (buy or sell).
- Execution quantity and price.
- Execution date and time.
- Venue or counterparty identifiers.

Identifiers should be interpreted within their relevant system and session context. An `ExecID`, for example, should not be assumed to be globally unique across every broker, venue, and trading system.

## Common reconciliation discrepancies

| Discrepancy | Description | Possible cause |
|---|---|---|
| Missing record | A transaction exists in one system but not another | Lost message, processing failure, delayed reporting |
| Duplicate record | The same business event appears more than once | Retransmission handled incorrectly, duplicate processing |
| Quantity mismatch | Recorded execution quantities differ | Partial processing, incorrect aggregation, missing correction |
| Price mismatch | The same execution has different reported prices | Incorrect data, correction not applied |
| Status mismatch | Systems disagree about an order's state | Delayed update, out-of-order processing |
| Identifier mismatch | Records cannot be associated reliably | Identifier mapping or correlation failure |
| Timing mismatch | Records have inconsistent timestamps | Clock differences, different timestamp conventions, reporting delays |

Not every discrepancy represents an actual trading error. Some differences are caused by reporting delays, different system representations, or legitimate lifecycle events.

## Responsibility for reconciliation

Different participants reconcile different parts of the trading lifecycle.

| Participant | Typical responsibility |
|---|---|
| Broker | Reconcile customer orders, executions, and internal trading records |
| Exchange / execution venue | Maintain and report venue-side order and execution records |
| Clearing organization | Reconcile cleared transactions and resulting obligations |
| Custodian | Reconcile securities holdings and cash records |
| Depository | Maintain securities position records and support settlement processes |

The exact responsibilities depend on the market structure, clearing arrangements, and the participants involved.

## Reconciliation vs. correction

Reconciliation and correction are related but distinct activities.

- **Reconciliation** identifies differences between records.
- **Investigation** determines the cause and responsible system or participant.
- **Correction** changes an incorrect record or processes an authorized trade adjustment.
- **Verification** confirms that the discrepancy has been resolved.

Reconciliation does not itself authorize a participant to modify an executed trade.

For example, if a broker's internal execution record is incorrect but the venue's execution is valid, the broker may need to correct its own records. If the venue execution itself is disputed, the matter must be handled through the applicable venue procedures.

## Why reconciliation matters

Reconciliation is essential for maintaining consistency across distributed trading systems.

It supports:

- Accurate customer order and execution reporting.
- Reliable position and cash calculations.
- Detection of missing or duplicated transactions.
- Identification of incorrect execution data.
- Operational recovery after communication or processing failures.
- Accurate clearing and settlement records.
- Auditability and regulatory recordkeeping.

In short, reconciliation ensures that the different systems involved in trading maintain a consistent representation of what happened.

## Review Questions

1. How does execution reconciliation differ from clearing reconciliation?
2. Why can successful FIX session recovery coexist with incorrect business records?
3. How should a reconciliation system treat a correction or cancellation so that it does not add a new fill?
4. What evidence would distinguish a timing discrepancy from an actual missing execution?