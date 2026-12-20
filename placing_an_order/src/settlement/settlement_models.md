# Settlement Models

## Overview

A settlement model describes how securities and cash obligations are organized and discharged. Several independent choices affect the process: whether obligations are settled individually or netted, how securities and cash are linked, and which institutions maintain the accounts.

These choices should not be confused with the clearing model. A CCP or bilateral arrangement describes counterparty relationships; gross or net settlement describes how settlement obligations are processed.

## Gross and Net Settlement

In **gross settlement**, each eligible obligation is settled separately. In **net settlement**, eligible obligations are offset according to the applicable rules before settlement.

Securities and cash may be netted on different bases, so a net share position alone does not determine the cash amount. See [Trade Netting](../clearing/trade_netting.md) for worked examples.

Netting can reduce transfers and liquidity needs, but participants remain subject to the system's eligibility, risk-management, and settlement rules. A transaction that is not eligible for netting may be processed trade for trade.

## Linking Securities and Payment

**Delivery versus payment (DVP)** links securities delivery to payment in accordance with the system's design and rules. **Free of payment (FOP)** transfers securities without an associated payment in that settlement instruction; a payment, if any, may occur separately.

Gross and net processing can be combined with DVP. A system may settle securities individually while settling related funds on a net basis. The timing and finality of each leg must be understood from the specific system's rules.

## Settlement Accounts

Transfers are typically recorded between accounts at a CSD or another settlement institution. A participant may act for its own account or for clients, while a custodian or agent may access the system on another institution's behalf.

See [Securities Settlement](securities_settlement.md), [Cash Settlement](cash_settlement.md), and [Delivery versus Payment](delivery_versus_payment.md).

## Summary

Gross versus net processing and DVP versus FOP describe different aspects of settlement. The applicable combination depends on the instrument, transaction, and system.

## Review Questions

1. Why can a system combine net settlement of cash with gross or net securities obligations?
2. How does gross settlement differ from net settlement in liquidity and transfer counts?
3. Why does DVP address a different risk from whether obligations are gross or net?
