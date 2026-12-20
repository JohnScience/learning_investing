# Execution Corrections and Cancellations

Execution corrections and cancellations are mechanisms for handling previously reported executions that need to be amended or reversed.

They are different from ordinary order modifications and cancellations:

- **Order cancellation:** Cancels the unfilled remainder of an active order.
- **Execution cancellation (trade bust):** Invalidates a previously reported execution.
- **Execution correction:** Amends the details of a previously reported execution.

An important distinction is that execution corrections and cancellations operate at the execution level, whereas ordinary order cancellations operate at the order level.

Once an execution has occurred, it creates a trade record and associated contractual obligations. Correcting or cancelling it requires the relevant trading systems to update their execution records and, where necessary, downstream clearing and settlement records.

## Execution cancellation (trade bust)

An execution cancellation, often called a *trade bust*, invalidates a previously reported execution.

Typical reasons include:
- An execution that violates applicable marketplace rules.
- An erroneous execution caused by a technical or operational malfunction.
- A duplicated or otherwise incorrectly recorded trade.
- A cancellation authorized under the applicable marketplace procedures.

For example, suppose a broker receives a report that 100 shares were executed at $10.04.

| Event | ExecID | ExecRefID | Quantity | Price |
|-------|--------|-----------|----------|-------|
| Original execution | X001 | — | 100 | $10.04 |
| Execution cancellation | X002 | X001 | 100 | $10.04 |

The second report references the original execution using `ExecRefID` (FIX tag 19).

The cancellation report has its own `ExecID`. It does not erase the original report; instead, it identifies the original execution as cancelled.

## Execution correction

An execution correction amends the details of a previously reported execution without invalidating the entire trade.

Typical reasons include:
- Incorrect execution price.
- Incorrect execution quantity.
- Incorrect execution details reported by a trading venue or intermediary.
- Other reporting errors that can be corrected under the applicable venue procedures.

For example, suppose the original execution was reported at an incorrect price:

| Event | ExecID | ExecRefID | Quantity | Price |
|-------|--------|-----------|----------|-------|
| Original execution | X001 | — | 100 | $10.04 |
| Execution correction | X002 | X001 | 100 | $10.05 |

The correction:
- Has a new `ExecID`.
- References the previous execution report through `ExecRefID`.
- Provides the corrected execution details, such as quantity or price.

The broker treats the corrected report as superseding the previous execution report. Its internal execution records, average execution price calculations, and related accounting must be updated.

A correction can involve different execution attributes depending on the venue's rules. Not every marketplace permits every field to be amended.

### Multiple corrections

An execution can sometimes be corrected more than once.

In FIX, each correction references the most recently corrected execution report.

| Event | ExecID | ExecRefID | Price |
|-------|--------|-----------|-------|
| Original execution | X001 | — | $10.04 |
| First correction | X002 | X001 | $10.05 |
| Second correction | X003 | X002 | $10.06 |

This creates a traceable history of the original report and subsequent corrections.

## When they happen

Execution corrections and cancellations occur after an execution has been reported. They are exceptional post-execution operations rather than ordinary order-management operations.

### Execution cancellation

Once a fill has occurred, the investor generally cannot unilaterally cancel it.

A trade can still be cancelled, but this typically requires an authorized process, such as:
- The exchange or marketplace determining that the execution qualifies for cancellation under its rules.
- A broker or trading participant requesting a trade review under applicable venue procedures.
- A mutually agreed trade cancellation where the relevant rules permit it.
- A technical or operational error requiring the execution to be invalidated.

There is no universal cancellation deadline. The applicable review window and eligibility criteria depend on the executing marketplace and regulatory framework.

### Execution correction

Execution correction is not an ordinary investor-controlled operation either.

There is no universal correction window. It depends on the executing marketplace's rules, the type of error, and the applicable trade-reporting and clearing procedures.

Corrections may be initiated shortly after execution or discovered later during reconciliation.

## Reporting an error and requesting a correction

When an investor identifies a potential execution error, they report the discrepancy to their broker.

The process typically involves:

1. **Discrepancy reporting:** The investor contacts the broker and identifies the potentially incorrect execution.
2. **Investigation:** The broker retrieves its order records, execution reports, and relevant venue records to establish what happened.
3. **Correction or cancellation request:** If an actual execution error is identified, the broker or another authorized trading participant may initiate the applicable correction or cancellation procedure.
4. **Review and resolution:** The marketplace or other authorized party evaluates the request and determines whether the execution can be corrected, cancelled, or must remain unchanged.
5. **Record updates:** The broker updates its execution records and communicates the outcome to the investor. Relevant clearing and settlement records may also need adjustments.

The roles of the participants can be summarized as follows:

| Participant | Role |
|------------|------|
| Investor | Reports a suspected execution discrepancy to the broker. |
| Broker | Investigates and initiates the appropriate request when authorized. |
| Exchange / trading venue | Reviews and processes requests under its rules. |
| Clearing organization | Updates relevant clearing records when necessary. |

Not every reporting error requires a marketplace correction. For example, if the execution was valid but the broker incorrectly recorded or displayed its details, the broker may need to correct its own records instead.

## FIX protocol representation

FIX communicates execution corrections and cancellations through Execution Report messages (`35=8`).

The relevant fields include:

| FIX field | Tag | Purpose |
|-----------|----:|---------|
| `ExecID` | 17 | Identifies the new execution report event. |
| `ExecRefID` | 19 | References the previous execution report being corrected or cancelled. |
| `ExecType` | 150 | Identifies the event being reported. |

Relevant `ExecType` values:

| Value | Name | Meaning |
|-------|------|---------|
| `F` | Trade | New execution. |
| `G` | Trade Correct | Correction to a previously reported execution. |
| `H` | Trade Cancel | Cancellation of a previously reported execution. |

FIX defines how these events are communicated between trading systems. It does not itself authorize a trade correction or cancellation; that authority comes from the applicable marketplace rules and procedures.

**Key takeaway:** An order cancellation stops further execution of an active order. An execution cancellation invalidates an already reported trade. An execution correction amends the details of an already reported trade.

## Review Questions

1. Why is an execution cancellation distinct from cancelling an active order remainder?
2. How does `ExecRefID` preserve the relationship between an original report and a later correction or cancellation?
3. Why might a broker need to update clearing and internal records after an execution correction?
4. How does a sequence of corrections differ from an initial execution and a later cancellation?