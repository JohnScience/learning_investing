# Clearing Reconciliation

## Overview

Clearing reconciliation is the process of comparing and verifying records maintained by clearing organizations, clearing members, custodians, settlement institutions, and other participants in the post-trade process.

Its purpose is to ensure that all relevant parties maintain consistent records of:

- Executed and cleared transactions.
- Participant positions.
- Net settlement obligations.
- Cash balances and payment obligations.
- Securities balances and delivery obligations.
- Margin requirements.
- Collateral holdings and movements.
- Settlement status.

Reconciliation helps identify discrepancies before they result in financial losses, incorrect settlement, or inaccurate participant records.

It is an ongoing operational process rather than a single stage performed only at the end of clearing.

## Purpose of Clearing Reconciliation

Clearing reconciliation serves several purposes:

1. **Data consistency** — ensures that records maintained by different parties reflect the same transactions and obligations.
2. **Financial accuracy** — verifies that calculated payment and delivery obligations are correct.
3. **Position integrity** — confirms that participant positions reflect accepted transactions and applicable clearing adjustments.
4. **Settlement readiness** — helps identify discrepancies that could prevent settlement.
5. **Risk management** — detects inconsistencies affecting margin, collateral, and other financial requirements.
6. **Operational control** — provides an auditable record of discrepancies, corrections, and resolutions.

Reconciliation is particularly important because clearing infrastructure involves multiple independent institutions and systems.

A transaction may be recorded differently by a broker, clearing member, clearing organization, custodian, and settlement institution if information is missing, delayed, duplicated, or incorrectly processed.

## What Is Reconciled?

Clearing reconciliation covers several categories of records.

### Trade Records

Trade reconciliation verifies that transactions accepted into clearing are consistent with the records maintained by relevant participants.

Typical fields include:

- Trade identifiers.
- Security identifiers.
- Buy or sell direction.
- Quantity.
- Execution price.
- Trade date.
- Settlement date.
- Clearing participant identifiers.
- Trade status.

Discrepancies may arise from rejected submissions, corrections, cancellations, duplicate records, or differences in transaction processing.

Trade-level reconciliation is particularly relevant where clearing organizations receive submissions from multiple parties.

### Position Records

Position reconciliation verifies that participant positions agree with the transactions and adjustments processed by the clearing organization.

A position may change as a result of:

- Newly accepted trades.
- Trade corrections or cancellations.
- Netting.
- Transfers between accounts or participants.
- Corporate actions.
- Settlement.
- Other position adjustments.

For example, if a participant's records indicate that it should receive 100 shares but the clearing organization's records indicate 80 shares, the discrepancy must be investigated.

### Settlement Obligations

Settlement reconciliation verifies that cash and securities obligations calculated by the clearing organization agree with participant and settlement-system records.

Relevant information includes:

- Securities to be delivered.
- Securities to be received.
- Cash payments.
- Cash receipts.
- Settlement dates.
- Settlement status.
- Outstanding obligations.

For net settlement systems, reconciliation must account for the participant's net obligations rather than simply comparing individual gross transactions.

### Margin Requirements

Margin reconciliation verifies that the margin requirements calculated by the clearing organization agree with the amounts recorded and acknowledged by the relevant clearing participants.

This may include:

- Initial margin.
- Variation margin.
- Additional margin requirements.
- Intraday margin calls.
- Margin payments and receipts.
- Outstanding margin obligations.

Discrepancies may result from differences in position data, valuation inputs, calculation timing, or the processing of margin calls.

### Collateral Records

Collateral reconciliation verifies that collateral records agree between the clearing organization and the institutions responsible for holding, transferring, or reporting the assets.

Relevant information includes:

- Collateral type.
- Asset identifiers.
- Quantity.
- Market value.
- Haircut.
- Recognized collateral value.
- Account allocation.
- Transfer status.
- Release status.

For example, a clearing organization may record a securities collateral transfer as completed while the relevant depository or custodian still reports the previous balance.

Such a discrepancy requires investigation before the collateral can be treated as fully available.

## Reconciliation Between Participants

Clearing reconciliation involves comparing records maintained by different institutions.

Typical reconciliation relationships include:

| Parties | Records compared |
|---|---|
| Clearing member and clearing organization | Trades, positions, margin, collateral, settlement obligations |
| Clearing member and custodian | Securities holdings, cash balances, collateral movements |
| Clearing member and settlement bank | Cash payments, receipts, and settlement balances |
| Clearing organization and depository | Securities movements and settlement status |
| Introducing broker and clearing broker | Customer trades, positions, balances, and allocations |
| Clearing member and internal systems | Front-office, clearing, accounting, and risk records |

Not every participant communicates directly with every institution. Some reconciliation processes are performed through intermediaries or service providers.

## Reconciliation Process

A simplified reconciliation process consists of the following stages.

### 1. Data Collection

Relevant records are collected from the systems and institutions involved in the clearing process.

Sources may include:

- Clearing organization reports.
- Trade and position files.
- Settlement reports.
- Margin statements.
- Collateral reports.
- Custodian statements.
- Bank statements.
- Internal clearing and accounting systems.

Data may be delivered through APIs, messaging systems, file transfers, or reporting portals, depending on the infrastructure.

### 2. Data Normalization

Before comparison, records may need to be converted into a consistent representation.

This can involve:

- Standardizing security identifiers.
- Normalizing participant and account identifiers.
- Converting currencies and numeric formats.
- Standardizing dates and timestamps.
- Mapping transaction status codes.
- Applying consistent sign conventions for positions and cash obligations.

Normalization is important because different systems may represent the same financial event differently.

### 3. Record Matching

Records are matched using identifiers and relevant business attributes.

Possible matching fields include:

- Trade or transaction identifiers.
- Security identifiers.
- Participant identifiers.
- Account identifiers.
- Trade and settlement dates.
- Quantities.
- Amounts.

Where a common identifier is unavailable, a combination of fields may be used.

Matching should account for the possibility that one transaction may generate multiple records, or that several transactions may be consolidated into a single net obligation.

### 4. Comparison

Matched records are compared to identify differences.

Comparisons may include:

- Exact identifier matches.
- Quantity differences.
- Price differences.
- Cash amount differences.
- Position differences.
- Settlement status differences.
- Timing differences.

Some differences may be acceptable within defined tolerances. Others require investigation.

### 5. Discrepancy Classification

Identified differences are classified to determine their likely cause and required action.

Common categories include:

| Discrepancy | Possible explanation |
|---|---|
| Missing record | Transaction not received or processed |
| Duplicate record | Transaction processed or reported more than once |
| Quantity mismatch | Incorrect quantity or incomplete processing |
| Price mismatch | Incorrect execution or valuation data |
| Status mismatch | Different processing stages or delayed updates |
| Timing mismatch | Reports generated at different times |
| Position mismatch | Missing trade, adjustment, transfer, or settlement |
| Cash mismatch | Incorrect payment, fee, or settlement calculation |
| Collateral mismatch | Transfer, valuation, or allocation discrepancy |

### 6. Investigation and Resolution

Discrepancies are investigated to establish the correct state of the transaction or obligation.

Resolution may involve:

- Requesting corrected records.
- Reprocessing missing information.
- Investigating rejected transactions.
- Correcting participant or account allocations.
- Reviewing settlement instructions.
- Confirming completed transfers.
- Escalating unresolved financial discrepancies.

Corrections must follow the relevant clearing organization's rules and preserve an auditable record of the original and corrected information.

### 7. Confirmation and Reporting

Once discrepancies have been resolved, the affected records are reconciled again.

The process should record:

- Original discrepancy.
- Identified cause.
- Corrective action.
- Responsible party.
- Resolution status.
- Relevant timestamps.
- Supporting transaction references.

Unresolved discrepancies remain subject to monitoring and escalation.

## Reconciliation Timing

Reconciliation can occur at different points throughout the clearing and settlement lifecycle.

### Intraday Reconciliation

Intraday reconciliation identifies discrepancies while clearing activity is still taking place.

It may be used to monitor:

- Newly accepted trades.
- Position changes.
- Intraday margin requirements.
- Collateral movements.
- Settlement activity.

Early detection allows participants to investigate problems before they affect later processing stages.

### End-of-Day Reconciliation

End-of-day reconciliation compares records after the main daily processing cycles.

It commonly includes:

- Final trade and position records.
- Net settlement obligations.
- Margin statements.
- Collateral balances.
- Cash and securities movements.
- Outstanding exceptions.

End-of-day reconciliation helps establish a consistent record of the participant's financial and operational position.

### Settlement Reconciliation

Settlement reconciliation verifies whether the expected cash and securities transfers actually occurred.

It compares settlement instructions and expected obligations against the results reported by relevant settlement institutions.

A clearing obligation may have been correctly calculated and reported while the corresponding settlement remains incomplete.

Therefore, clearing reconciliation and settlement reconciliation are related but distinct activities.

## Reconciliation in Net Settlement Systems

Net settlement introduces additional considerations because multiple transactions may be consolidated into a smaller number of settlement obligations.

For example, a participant may have the following transactions in the same security:

| Transaction | Quantity |
|---|---:|
| Buy | 100 |
| Buy | 50 |
| Sell | 30 |
| Sell | 20 |
| **Net position** | **+100** |

A reconciliation process must verify that the underlying transactions and the resulting net position are consistent.

It should not expect the participant's net settlement obligation to contain a separate delivery instruction for every original trade.

The same principle applies to cash obligations, which may be consolidated according to the applicable clearing and settlement model.

This is particularly important when reconciling systems that maintain trade-level records against systems that report net positions or obligations.

## Reconciliation Exceptions

A reconciliation exception occurs when records cannot be matched or contain differences that require investigation.

Exceptions should be managed according to their financial impact, urgency, and operational significance.

Common classifications include:

- **Informational** — differences caused by timing or reporting conventions that do not require correction.
- **Pending** — discrepancies awaiting additional information or processing.
- **Action required** — discrepancies requiring correction or confirmation.
- **Financially significant** — discrepancies affecting positions, payments, margin, or collateral.
- **Unresolved** — discrepancies that remain open after investigation.
- **Resolved** — discrepancies that have been corrected or otherwise satisfactorily explained.

Exceptions may be prioritized according to:

- Monetary exposure.
- Settlement deadlines.
- Potential regulatory implications.
- Impact on customer accounts.
- Risk of failed settlement.
- Age of the discrepancy.

Unresolved discrepancies should be escalated according to established operational procedures.

## Reconciliation Controls and Auditability

Reconciliation processes should provide sufficient controls to ensure that discrepancies are detected, investigated, and resolved consistently.

Common controls include:

- Automated matching and comparison.
- Unique transaction and reference identifiers.
- Duplicate detection.
- Completeness checks.
- Tolerance thresholds.
- Segregation of duties.
- Exception queues.
- Escalation procedures.
- Audit logs.
- Historical reconciliation reports.

Automation can significantly reduce manual work, but exceptions still require investigation and, in some cases, human approval.

A reconciliation process should preserve the relationship between original records, corrected records, and the actions taken to resolve discrepancies.

## Clearing Reconciliation in US and Canadian Clearing

Reconciliation arrangements depend on the clearing organization, the relevant clearing service, and the participants involved.

### United States

The National Securities Clearing Corporation (NSCC) provides clearing services for US securities markets, including its Continuous Net Settlement (CNS) service.

Participants reconcile their records against NSCC reports and other relevant information concerning:

- Accepted transactions.
- Net positions.
- Clearing obligations.
- Financial requirements.
- Settlement activity.

The Depository Trust Company (DTC) provides securities depository and settlement services.

Reconciliation involving DTC may include securities positions, account balances, and settlement-related movements.

NSCC and DTC are distinct infrastructures, so reconciliation procedures and records depend on the specific service involved.

### Canada

The Canadian Depository for Securities (CDS) operates Canadian clearing and settlement infrastructure through CDSX.

Canadian participants reconcile relevant transaction, position, cash, securities, and collateral records against information provided by CDS and other institutions involved in settlement.

The exact reconciliation requirements depend on the applicable CDS service and participant arrangements.

Canadian procedures should not be assumed to be identical to NSCC procedures.

## Summary

Clearing reconciliation verifies that records maintained by clearing organizations, participants, custodians, and settlement institutions agree.

Its main activities include:

- Collecting and normalizing records.
- Matching transactions and obligations.
- Comparing positions, balances, and financial requirements.
- Identifying and classifying discrepancies.
- Investigating and resolving exceptions.
- Confirming settlement results.
- Maintaining auditable reconciliation records.

Reconciliation is an ongoing control process that supports the accuracy, integrity, and reliability of clearing and settlement infrastructure.
