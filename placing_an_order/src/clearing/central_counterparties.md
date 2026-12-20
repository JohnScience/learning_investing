# Central Counterparties

## Overview

A Central Counterparty (CCP) is a financial market infrastructure institution that interposes itself between the original counterparties to eligible financial transactions, becoming the buyer to every seller and the seller to every buyer.

CCPs provide central counterparty clearing services by replacing bilateral counterparty relationships with separate contractual relationships between each clearing participant and the CCP.

This arrangement reduces the direct counterparty exposure between market participants and centralizes the management of counterparty risk within the clearing infrastructure.

CCPs are typically operated by clearing organizations and are an important component of centrally cleared financial markets.

The principal functions of a CCP include:

- **Novation:** Replacing the original contractual relationship between trading counterparties with obligations to the CCP.
- **Counterparty risk management:** Managing the financial exposure arising from clearing participants' positions.
- **Margin collection:** Requiring clearing participants to provide financial resources to cover potential losses.
- **Position management:** Maintaining records of participants' cleared positions and obligations.
- **Default management:** Managing the failure of a clearing participant to fulfill its obligations.

Not all clearing organizations operate as CCPs, and not all transactions processed by a clearing organization necessarily receive central counterparty clearing.

## Central Counterparty Mechanism

The defining characteristic of a CCP is its position between the original counterparties.

In a bilateral transaction, the buyer and seller have direct contractual obligations to each other.

Under central counterparty clearing, the CCP becomes the counterparty to both sides of the transaction.

For example, consider a transaction in which Participant A sells 100 shares to Participant B.

**Without central counterparty clearing:**

- Participant A has an obligation to deliver 100 shares to Participant B.
- Participant B has an obligation to pay the agreed purchase price to Participant A.
- Each participant is exposed directly to the other participant's ability to fulfill its obligations.

**With central counterparty clearing:**

- Participant A has an obligation to deliver 100 shares to the CCP.
- The CCP has an obligation to pay Participant A.
- The CCP has an obligation to deliver 100 shares to Participant B.
- Participant B has an obligation to pay the CCP.

The CCP therefore assumes the contractual counterparty position on both sides of the transaction.

### Counterparty Substitution

The transformation can be represented as follows:

**Original transaction:**

`Participant A <-> Participant B`

**After central counterparty clearing:**

`Participant A <-> CCP <-> Participant B`

The CCP maintains separate obligations toward each participant rather than requiring the original counterparties to settle directly with each other.

This arrangement allows participants to manage their exposure to a centralized clearing institution rather than maintaining direct counterparty exposure to every other participant.

## Novation

Novation is the legal mechanism through which an existing contractual obligation is replaced by a new contractual obligation.

In central counterparty clearing, novation transforms the original transaction between two trading counterparties into two separate transactions involving the CCP.

For an executed transaction:

1. The original buyer and seller establish a contractual transaction.
2. The transaction is submitted to the clearing infrastructure.
3. The transaction is accepted for central counterparty clearing under the applicable rules.
4. The original contractual relationship is replaced by separate obligations between the CCP and each clearing participant.

Following novation, the original buyer and seller no longer have direct contractual settlement obligations to each other for that cleared transaction.

The CCP becomes responsible for managing the resulting obligations according to its rules and procedures.

### Novation and Alternative CCP Entry Mechanisms

Novation is not the only legal mechanism through which a CCP can become the counterparty to a transaction.

Depending on the clearing arrangement, a CCP may also use an open offer mechanism.

Under open offer, the CCP automatically becomes a counterparty when an eligible transaction is executed, provided the applicable conditions are satisfied.

Unlike traditional novation, open offer does not require an existing bilateral contract to be replaced after execution.

The specific legal mechanism depends on the CCP's rulebook and the applicable market infrastructure.

## CCP Position Management

After accepting transactions for clearing, a CCP maintains the resulting positions and obligations of its clearing participants.

These positions represent the CCP's contractual relationships with its participants.

For example, if a clearing participant has multiple purchases and sales of the same security, the CCP may consolidate eligible transactions into a net position.

This allows the CCP to manage the participant's aggregate obligations rather than treating every transaction as an independent settlement requirement.

Position management includes:

- Maintaining participant-level positions.
- Tracking purchases, sales, and resulting net positions.
- Calculating settlement obligations.
- Processing position adjustments and transaction corrections.
- Applying the applicable netting and settlement rules.

Position management is closely related to trade netting, which is described in the [Trade Netting](trade_netting.md) page.

## Counterparty Risk Management

By becoming the counterparty to both sides of eligible transactions, a CCP assumes exposure to the financial ability of its clearing participants to fulfill their obligations.

The CCP must therefore maintain risk management mechanisms designed to protect itself and its participants against potential defaults.

The principal mechanisms include:

- **Initial margin:** Collateral collected to cover potential future exposure arising from changes in market prices during the period required to close or replace a defaulting participant's positions.
- **Variation margin:** Payments or collateral transfers reflecting changes in the market value of cleared positions.
- **Collateral requirements:** Rules governing the types, valuation, and eligibility of assets accepted as collateral.
- **Position limits:** Restrictions designed to control excessive concentrations of exposure.
- **Liquidity management:** Arrangements ensuring that the CCP can meet its payment and settlement obligations when they become due.
- **Default management:** Procedures for handling the failure of clearing participants.

These mechanisms are complementary and operate within the CCP's broader risk management framework.

Further details are covered in:
- [Margin Requirements](margin_requirements.md)
- [Collateral Management](collateral_management.md)
- [Default Management](default_management.md)

## Default Management and Loss Allocation

A CCP must be able to continue operating even if one or more clearing participants fail to meet their obligations.

CCPs therefore establish default management procedures and financial resources designed to absorb losses resulting from participant defaults.

A common mechanism is a default waterfall: a predefined sequence in which financial resources are used to cover losses.

Depending on the CCP's rules and applicable regulations, the waterfall may include:

1. The defaulting participant's available margin.
2. The defaulting participant's contribution to the default fund.
3. The CCP's dedicated financial resources.
4. Contributions from non-defaulting participants to the default fund.
5. Additional recovery resources and loss-allocation mechanisms, where applicable.

The exact sequence and available resources vary between CCPs.

Default management may also involve closing or transferring the defaulting participant's positions, hedging market exposure, and conducting auctions through which other clearing participants assume the positions.

The objective is to manage the default without disrupting the clearing and settlement process.

## CCPs and Clearing Organizations

A CCP is a particular type of clearing institution defined by the central counterparty role it performs.

A clearing organization may provide several services, including trade capture, validation, processing, settlement coordination, and depository services.

However, these activities do not necessarily involve the organization becoming the counterparty to the transactions it processes.

The distinction is important:

| Characteristic | Clearing organization | CCP |
|---|---|---|
| Trade capture | May provide | May provide |
| Trade validation | May provide | May provide |
| Transaction processing | May provide | May provide |
| Novation | Not necessarily | Yes, where novation is the applicable mechanism |
| Becomes counterparty to both sides | Not necessarily | Yes |
| Counterparty risk management | Depends on services | Core responsibility |
| Margin requirements | Not necessarily | Core risk management mechanism |
| Default management | Depends on services | Core responsibility |

A clearing organization can operate a CCP service for eligible transactions while processing other transactions without central counterparty interposition.

## Examples of Central Counterparties

### United States

**National Securities Clearing Corporation (NSCC)**

NSCC is a DTCC subsidiary that provides central counterparty clearing services for eligible US securities transactions.

Its Continuous Net Settlement (CNS) system provides:

- Central counterparty clearing through novation.
- Multilateral netting of eligible transactions.
- Continuous position management.
- Margin and collateral-based risk management.
- Coordination of settlement obligations through DTCC infrastructure.

NSCC does not provide identical central counterparty treatment for every transaction it processes. Transactions outside CNS may follow alternative processing arrangements.

### Canada

**CDS Clearing and Depository Services Inc. (CDS)**

CDS operates Canada's principal securities clearing and settlement infrastructure through CDSX.

CDSX supports central counterparty clearing for eligible transactions through its CNS arrangement.

Under this arrangement:

- CDS becomes the counterparty to eligible transactions.
- Transactions are consolidated into net obligations.
- CDS manages the resulting counterparty exposure.
- Settlement obligations are processed through CDSX.

Other transactions may be processed through Trade-for-Trade arrangements without central counterparty novation.

## Benefits and Limitations of Central Counterparties

### Benefits

Central counterparty clearing provides several important benefits:

- **Reduced bilateral counterparty exposure:** Participants face the CCP rather than maintaining direct counterparty exposure to every trading participant.
- **Multilateral netting:** Eligible transactions can be consolidated into fewer settlement obligations.
- **Centralized risk management:** Margin, collateral, and default management are coordinated within a common infrastructure.
- **Operational standardization:** Participants use common clearing procedures and settlement arrangements.
- **Market transparency:** Centralized position and exposure management provides the CCP with a consolidated view of its clearing activities.

### Limitations and Risks

Central counterparty clearing also introduces important risks:

- **Concentration of risk:** A CCP becomes a central point of exposure for its participants and the financial system.
- **Systemic importance:** Operational or financial difficulties at a major CCP can affect multiple market participants.
- **Liquidity requirements:** Margin calls and settlement obligations can create substantial short-term liquidity demands.
- **Default fund mutualization:** Under applicable arrangements, non-defaulting participants may be exposed to losses beyond their individual transactions.
- **Operational dependency:** Participants depend on the availability and reliability of the CCP's infrastructure.

A CCP reduces and manages counterparty risk; it does not eliminate it.

## Summary

A Central Counterparty is an institution that becomes the buyer to every seller and the seller to every buyer for eligible centrally cleared transactions.

Through novation or another applicable legal mechanism, a CCP replaces bilateral counterparty relationships with separate contractual obligations between itself and clearing participants.

It manages the resulting exposures through position management, netting, margin requirements, collateral, liquidity arrangements, and default management procedures.

NSCC in the United States and CDS in Canada provide central counterparty clearing services for eligible equity transactions.

Central counterparty clearing is therefore a fundamental mechanism for reducing bilateral counterparty exposure and coordinating risk management across financial markets.
