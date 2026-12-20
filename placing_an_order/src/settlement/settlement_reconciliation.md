# Settlement Reconciliation

## Overview

Settlement reconciliation compares internal records with information from counterparties, custodians, clearing organizations, depositories, and cash accounts. Its purpose is to identify and resolve differences in obligations, settlement status, securities positions, and cash balances.

## What Is Compared

| Comparison | Examples of differences |
|---|---|
| Trade and settlement instructions | Wrong quantity, date, account, or amount |
| Expected and actual deliveries | Missing, partial, duplicated, or unexpected delivery |
| Securities positions | A position recorded internally but not at the custodian |
| Cash movements | Missing payment, incorrect currency, or unexpected charge |
| Open obligations | An item marked settled internally but still open externally |

Comparisons must account for timing, cutoffs, partial settlement, netting, and the different ways systems identify transactions.

## Resolving a Break

A **break** is a discrepancy between records. The [general reconciliation workflow](../execution_reporting/reconciliation.md#how-reconciliation-is-performed) applies: investigate whether a break reflects timing or an error, make authorized corrections, and verify or escalate the outcome.

For example, if an internal record shows 100 shares received but the custodian reports only 60, the remaining 40 may be pending, failed, or incorrectly recorded. The operator should verify the actual settlement status before changing records.

## Monitoring and Controls

Unresolved breaks should be assigned, aged, and escalated according to risk and internal procedures. Controls may include independent review, audit trails, exception reporting, and follow-up on aged fails.

Reconciliation supports confidence in recorded outcomes, but it does not itself create settlement finality. See [Settlement Finality](settlement_finality.md).

## Review Questions

1. How does settlement reconciliation verify more than whether a trade matched?
2. Why can a 60-share delivered position and a 100-share expected position require investigation rather than an automatic correction?
3. Which breaks should remain open until system status and source records can confirm the outcome?
