# Settlement Instructions

## Overview

Settlement instructions tell the relevant intermediaries and systems what to deliver, where to deliver it, and under what terms. They translate an agreed obligation into information that can be processed through settlement accounts.

## Common Instruction Fields

| Field | Purpose |
|---|---|
| Security identifier | Identifies the security to be delivered |
| Quantity | Specifies the number of shares or principal amount |
| Delivering and receiving parties | Identifies the relevant counterparties or their agents |
| Settlement accounts | Identifies the accounts and institutions involved |
| Settlement date | Specifies when settlement is intended |
| Payment amount and currency | Specifies the cash obligation, if applicable |
| Settlement method | Indicates terms such as delivery versus payment or free of payment |
| Reference | Connects the instruction to the trade or other obligation |

Required fields, formats, and identifiers depend on the market and system. The transaction price, accrued interest, taxes, and fees can affect the final settlement amount.

## Standing and Transaction-Specific Instructions

**Standing settlement instructions** provide reusable account and agent details for a particular relationship, market, or currency. Transaction-specific instructions supply details such as security, quantity, date, and amount.

Standing instructions must be maintained and validated: a correct trade can still fail if it is sent to an outdated account or agent. Changes to sensitive payment or account details require appropriate authorization and independent verification under the institution's controls.

## Validation and Exceptions

Participants check that instructions are complete, consistent with the trade, accepted by the relevant systems, and consistent with counterparty details. Rejected, unmatched, or amended instructions must be investigated and communicated to affected parties.

An accepted instruction is not itself proof of settlement. Participants must monitor its status through completion or resolve any exception.

See [Settlement Matching and Confirmation](settlement_matching_and_confirmation.md) and [Settlement Reconciliation](settlement_reconciliation.md).

## Review Questions

1. Why can a complete trade economically but still fail because a settlement instruction is inaccurate?
2. How do standing and transaction-specific instructions divide the information needed for settlement?
3. What evidence would distinguish accepted instructions from completed final settlement?
