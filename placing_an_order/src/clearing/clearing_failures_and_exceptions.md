# Clearing Failures and Exceptions

## Overview

Clearing failures and exceptions are situations in which transactions, positions, financial obligations, or operational processes cannot be completed as expected within the clearing infrastructure.

They may arise from:

- Invalid or incomplete trade submissions.
- Trade matching discrepancies.
- Clearing eligibility restrictions.
- Insufficient margin or collateral.
- Incorrect participant or account information.
- Failed cash or securities transfers.
- Communication and processing failures.
- Differences between records maintained by participants and clearing organizations.

Some exceptions are resolved through ordinary operational procedures, while others require financial adjustments, transaction corrections, or escalation.

A clearing exception does not automatically constitute a participant default. Its significance depends on the nature of the problem, its financial impact, applicable deadlines, and the rules of the clearing organization.

## Types of Clearing Failures

Clearing failures can be grouped according to the stage of the clearing lifecycle at which they occur.

### Trade Submission and Capture Failures

These failures occur when trade information cannot be successfully submitted to or recorded by the clearing organization.

Common causes include:

- Missing mandatory fields.
- Invalid security identifiers.
- Incorrect participant or account identifiers.
- Invalid trade dates or settlement dates.
- Duplicate submissions.
- Unsupported transaction types.
- Communication failures.
- Submission outside permitted processing windows.

Possible outcomes include:

- Rejected submission.
- Pending processing.
- Duplicate detection.
- Request for corrected information.
- Delayed trade capture.

A rejected submission means that the transaction has not necessarily been accepted into the clearing service. The participant must determine whether correction and resubmission are permitted.

### Trade Validation and Matching Failures

These failures occur when submitted trade information does not satisfy the clearing organization's validation or matching requirements.

Examples include:

- Inconsistent quantities.
- Different security identifiers.
- Incorrect trade prices.
- Conflicting participant information.
- Inconsistent settlement dates.
- Missing corresponding trade records where bilateral matching is required.

Possible outcomes include:

- Unmatched trade records.
- Rejected transactions.
- Pending matching.
- Requests for correction or confirmation.

Not every clearing arrangement requires bilateral matching. In centralized trade submission models, the clearing organization may receive a single authoritative trade record rather than independently submitted records from both sides.

Trade matching failures should also be distinguished from exchange order-matching failures. Exchange matching determines which orders execute; clearing matching, where applicable, compares records of already executed transactions.

### Clearing Eligibility Failures

A transaction may be successfully executed on a trading venue but fail to qualify for acceptance into a particular clearing service.

Potential reasons include:

- The security is not eligible for the clearing service.
- The transaction type is unsupported.
- The participant is not authorized for the relevant service.
- The transaction does not meet applicable clearing rules.
- The transaction was submitted outside permitted conditions.

The handling of an ineligible transaction depends on the relevant market and clearing arrangements.

An execution should not automatically be assumed to have received CCP protection merely because it occurred on an exchange.

### Netting and Position Processing Exceptions

Netting and position management can encounter discrepancies when underlying transactions or participant records are incomplete or inconsistent.

Examples include:

- Incorrect position calculations.
- Missing or duplicated transactions.
- Incorrect participant allocations.
- Inconsistent account balances.
- Incorrect treatment of trade corrections.
- Differences between gross transaction records and net settlement obligations.

These exceptions may affect the positions and obligations reported by the clearing organization.

They should be investigated before affected obligations are treated as final.

### Margin and Collateral Failures

Margin and collateral exceptions occur when participants cannot satisfy applicable financial requirements or when collateral cannot be accepted or recognized as expected.

Common examples include:

- Insufficient margin.
- Failure to meet a margin call.
- Ineligible collateral.
- Insufficient recognized collateral value.
- Collateral transfer failures.
- Incorrect collateral allocation.
- Expired or otherwise ineligible securities.
- Breaches of collateral concentration limits.

The consequences depend on the applicable rules and the nature of the failure.

For example, an invalid collateral submission may simply require replacement with eligible assets. Failure to meet a required margin obligation by its deadline may constitute a default event.

See [Margin Requirements](margin_requirements.md) and [Collateral Management](collateral_management.md) for the underlying financial requirements and collateral processes.

### Settlement Failures

Settlement failures occur when expected cash or securities transfers are not completed. The obligation may remain outstanding, and the failure does not necessarily mean that the trade was invalid or the participant formally defaulted.

See [Settlement Failures and Buy-ins](../settlement/settlement_failures_and_buy_ins.md) for causes, open-fail management, and buy-ins.

### Communication and Processing Failures

Clearing infrastructure depends on communication between participants, clearing organizations, custodians, banks, and depositories.

Operational failures may include:

- Network interruptions.
- Message delivery failures.
- Duplicate messages.
- Delayed acknowledgements.
- Incorrect message sequencing.
- Interface failures.
- Processing delays.
- Inconsistent system states.

Such failures can cause uncertainty about whether a transaction or instruction was received, accepted, rejected, or processed.

Participants must distinguish between a failed communication attempt and a failed business transaction.

For example, a missing acknowledgement does not necessarily mean that the clearing organization did not process the original instruction.

Blindly resubmitting the instruction may create duplicate processing if the original request was already accepted.

## Common Exception Statuses

Clearing organizations and their systems use status codes to communicate the processing state of transactions and obligations.

Terminology differs between infrastructures, but common conceptual statuses include:

| Status | Meaning |
|---|---|
| Submitted | Information has been sent for processing |
| Pending | Processing is incomplete |
| Accepted | The transaction or instruction has been accepted |
| Rejected | The transaction or instruction failed a processing requirement |
| Unmatched | Corresponding records do not agree where matching is required |
| Partially processed | Some, but not all, relevant operations have completed |
| Failed | An expected operation could not be completed |
| Settled | The relevant settlement obligation has been completed |
| Cancelled | The transaction or instruction has been cancelled under applicable procedures |

These are conceptual descriptions rather than a universal set of clearing-system status codes.

The meaning of an actual status must be interpreted using the relevant clearing organization's documentation.

## Exception Handling Process

A structured exception-handling process helps participants resolve operational problems without introducing additional inconsistencies.

### 1. Detection

The exception is detected through:

- Rejection messages.
- Processing acknowledgements.
- Clearing reports.
- Settlement reports.
- Margin statements.
- Collateral reports.
- Reconciliation processes.
- Internal monitoring and validation.

### 2. Classification

The exception is classified according to its nature and impact.

Relevant dimensions include:

- Affected transaction or obligation.
- Processing stage.
- Financial exposure.
- Settlement deadline.
- Customer impact.
- Regulatory or contractual significance.
- Responsible institution.

### 3. Investigation

The responsible party determines the cause of the exception.

This may require comparing records from:

- The executing broker.
- The clearing member.
- The clearing organization.
- The custodian.
- The settlement bank.
- The depository.
- Other relevant service providers.

The investigation should establish whether the problem concerns transaction data, processing state, financial resources, communication, or settlement execution.

### 4. Corrective Action

Depending on the cause, corrective action may include:

- Correcting transaction information.
- Resubmitting an eligible transaction.
- Confirming the processing status of an earlier submission.
- Correcting account allocations.
- Providing missing collateral.
- Meeting outstanding payment obligations.
- Submitting corrected settlement instructions.
- Requesting an authorized trade adjustment.
- Coordinating with the relevant institution.

Corrections must follow applicable rules and preserve the integrity of the original transaction record.

### 5. Verification

After corrective action, the affected transaction or obligation is checked again.

The responsible parties verify that:

- The correction was accepted.
- Relevant records are consistent.
- Financial obligations are accurate.
- Settlement can proceed.
- No duplicate or conflicting instruction was introduced.

### 6. Escalation

Exceptions that cannot be resolved within normal operational procedures are escalated.

Escalation may involve:

- Clearing operations.
- Risk management.
- Settlement operations.
- Compliance teams.
- Senior operational management.
- The relevant clearing organization's support or default-management functions.

The escalation path depends on the nature and severity of the exception.

### 7. Closure and Documentation

Once resolved, the exception is closed and documented.

A useful exception record includes:

- Unique exception identifier.
- Affected transaction or obligation.
- Detection timestamp.
- Exception category.
- Description of the problem.
- Responsible party.
- Investigation findings.
- Corrective actions.
- Resolution timestamp.
- Final status.
- Supporting references and audit records.

## Exception Severity and Prioritization

Not all clearing exceptions require the same urgency.

A practical classification may use the following categories:

| Severity | Description | Example |
|---|---|---|
| Informational | Does not require corrective action | Reporting delay with confirmed processing |
| Low | Limited operational impact | Non-critical reference-data discrepancy |
| Medium | Requires correction but does not immediately threaten settlement | Incorrect account allocation |
| High | May affect financial obligations or settlement deadlines | Insufficient securities for delivery |
| Critical | May create significant financial or systemic exposure | Failure to meet a material clearing obligation |

Actual severity classifications vary between organizations.

Prioritization should consider not only the financial amount but also the time remaining before relevant processing or settlement deadlines.

## Clearing Failures vs. Participant Default

A clearing exception and a participant default are related but distinct concepts.

A clearing exception describes an operational or financial problem that requires investigation or corrective action.

A participant default is a formal event or condition defined by the clearing organization's rules.

Examples:

| Situation | Potential classification |
|---|---|
| Invalid security identifier | Submission exception |
| Unmatched trade records | Matching exception |
| Delayed communication acknowledgement | Communication exception |
| Ineligible collateral submission | Collateral exception |
| Insufficient collateral after a required deadline | Potential default event |
| Unpaid settlement obligation | Potential default event |
| Insolvency of a clearing member | Potential default event |

Whether a particular event constitutes a default depends on the applicable contractual and regulatory framework.

When a formal default occurs, the clearing organization may activate its default-management procedures.

See [Default Management](default_management.md).

## Clearing Failures and Settlement Consequences

An unresolved clearing exception may affect subsequent processing stages.

For example:

- A rejected trade may not enter the intended clearing service.
- An unmatched transaction may remain pending.
- An incorrect position may result in an incorrect net obligation.
- Insufficient margin may prevent a participant from satisfying its financial requirements.
- A failed securities delivery may leave an outstanding settlement obligation.
- An unresolved cash discrepancy may prevent the completion of settlement.

The impact depends on where the failure occurs and whether the relevant clearing organization permits correction, resubmission, or alternative processing.

An exception at an earlier stage can propagate into later stages if it is not detected and resolved.

## Operational Controls and Prevention

Clearing organizations and participants use preventive and detective controls to reduce the frequency and impact of failures.

Common controls include:

- Input validation.
- Reference-data validation.
- Unique transaction identifiers.
- Duplicate detection.
- Idempotent processing.
- Message acknowledgements.
- Sequence monitoring.
- Automated reconciliation.
- Margin and collateral monitoring.
- Settlement readiness checks.
- Exception queues.
- Escalation procedures.
- Audit logging.
- Business continuity and disaster recovery arrangements.

Operational resilience is particularly important because clearing infrastructure must continue functioning during periods of high market activity, technical disruption, or participant distress.

## US and Canadian Clearing Context

The exact handling of clearing failures depends on the clearing organization and the relevant service.

### United States

The National Securities Clearing Corporation (NSCC) operates clearing services, including Continuous Net Settlement (CNS), for eligible US securities transactions.

Its rules and procedures govern matters such as:

- Transaction submission and acceptance.
- Clearing member obligations.
- Position and settlement processing.
- Financial requirements.
- Failure to meet clearing obligations.
- Member default and related procedures.

The Depository Trust Company (DTC) operates separate securities depository and settlement services.

Failures involving NSCC clearing obligations should be distinguished from failures involving DTC securities movements and settlement processing.

### Canada

CDSX is operated by CDS Clearing and Depository Services Inc.; see the [US and Canadian infrastructure comparison](../settlement/us_and_canadian_settlement_systems.md).

Canadian participants may encounter exceptions involving:

- Transaction processing.
- Participant and account information.
- Cash and securities obligations.
- Collateral requirements.
- Settlement instructions.
- Failed transfers.

The applicable procedures depend on the relevant CDS service and its operating rules.

Canadian clearing and settlement procedures should not be assumed to be identical to those used by NSCC and DTC.

## Summary

Clearing failures and exceptions occur when transactions, financial obligations, or operational processes cannot proceed as expected.

They may arise during:

- Trade submission and capture.
- Trade validation and matching.
- Clearing eligibility checks.
- Netting and position processing.
- Margin and collateral management.
- Settlement.
- Communication and system processing.

Effective exception management involves detecting, classifying, investigating, correcting, verifying, escalating, and documenting discrepancies.

Most importantly, an operational exception does not automatically constitute a participant default. Formal default procedures apply when the relevant conditions defined by the clearing organization's rules are met.

## Review Questions

1. How does exception severity differ from the question of whether a formal default occurred?
2. Why can a communication failure require duplicate prevention rather than immediate resubmission?
3. How can an earlier trade-capture problem propagate into margin or settlement problems?
4. What evidence should be retained before a clearing exception is closed?
