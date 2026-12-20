# Delivery versus Payment

## Overview

Delivery versus payment (DVP) is a settlement arrangement that links securities delivery to payment so that one occurs if and only if the corresponding other leg occurs, as specified by the system's rules.

The purpose is to reduce **principal risk**: the risk of delivering the full value of an asset while not receiving the corresponding payment or securities.

## Example

A seller delivers 100 shares against a payment of USD 2,500. Under the applicable DVP arrangement, the system's controls link the delivery and payment obligations rather than allowing one party to complete its side independently without the corresponding other side.

The example omits fees and assumes the instructions and assets are eligible. Actual processing may include netting, credit controls, and different timing for securities and funds settlement.

## Timing and Netting

DVP does not require every system to move final cash and securities simultaneously on an individual transaction basis. Depending on the model, securities and funds may be processed on gross or net bases, and their final settlement may occur at different points.

The legal and operational protections depend on the specific system, its safeguards, and its finality rules. Participants should not infer that a displayed securities credit alone proves that all related cash obligations are final.

## Free of Payment

A **free-of-payment (FOP)** instruction transfers securities without an associated cash payment in that instruction. It can be appropriate for movements such as transfers between custody accounts or collateral deliveries. Any separately arranged payment is not protected by a DVP link in that instruction.

## Remaining Risks

DVP reduces principal risk but does not eliminate all risks. A party can still face replacement-cost risk from a failed trade, liquidity pressure while waiting for delivery or payment, operational errors, or exposure arising from the custody chain.

See [Settlement Models](settlement_models.md) and [Settlement Finality](settlement_finality.md).

## Review Questions

1. What principal risk does DVP reduce, and why can it remain preferable to separate securities and cash instructions?
2. How can DVP be combined with net settlement without making every securities and cash leg simultaneous?
3. Why does FOP transfer create different risk than DVP?
