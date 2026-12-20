# Settlement Matching and Confirmation

## Overview

Matching and confirmation help participants agree on transaction and settlement details before securities and cash move. Their exact sequence and terminology vary by market, platform, and participant.

## Trade Confirmation and Affirmation

A trade confirmation communicates the agreed economics, such as security, side, quantity, price, and trade date. For institutional trades, an investment manager may allocate an execution among client accounts, after which confirmations are prepared and affirmed or otherwise agreed under the relevant workflow.

Confirmation or affirmation indicates agreement on details; it does not mean the transaction has settled.

## Settlement Matching

Settlement matching compares the instructions submitted by the delivering and receiving parties, or by their agents, against the fields required by the settlement system.

This differs from [clearing trade matching](../clearing/trade_capture_and_matching.md#trade-matching), which compares records of an executed transaction.

For example:

| Field | Deliverer's instruction | Receiver's instruction |
|---|---|---|
| Security | ABC shares | ABC shares |
| Quantity | Deliver 100 | Receive 100 |
| Settlement date | Tuesday | Tuesday |
| Payment | Receive USD 2,500 | Pay USD 2,500 |

The instructions are complementary. If one side specifies 1,000 shares instead, the mismatch must be corrected before the instructions can match where matching is required.

The fields and tolerance rules are system-specific. Some flows use matched or centrally generated instructions rather than requiring both parties to enter every instruction independently.

## Resolving Exceptions

Participants investigate discrepancies against the trade record and authorized instructions, agree corrections with the relevant parties, and resubmit or amend as required. They also monitor deadlines and unmatched items.

Matching reduces operational risk but does not guarantee that securities or cash will be available, nor that settlement has become final. See [Settlement Instructions](settlement_instructions.md) and [Settlement Failures and Buy-ins](settlement_failures_and_buy_ins.md).

## Review Questions

1. How does trade confirmation differ from settlement matching?
2. Which discrepancies must be resolved before complementary settlement instructions can match?
3. Why can matched instructions still fail to complete due to unavailable securities or cash?
