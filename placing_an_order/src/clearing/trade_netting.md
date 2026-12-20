# Trade Netting

## Overview

Trade netting is a clearing process through which multiple eligible transactions are consolidated into fewer settlement obligations between clearing participants.

Instead of settling every executed transaction independently, a clearing organization calculates the aggregate obligations resulting from a participant's eligible purchases and sales.

The resulting net obligations represent the securities and funds that each participant must deliver or receive through the settlement infrastructure.

Trade netting reduces the number of settlement movements, operational processing requirements, and gross financial obligations associated with securities transactions.

Netting is particularly important in centrally cleared markets, where clearing organizations consolidate transactions across multiple participants.

The principal functions of trade netting include:

- **Position aggregation:** Consolidating eligible purchases and sales of the same security.
- **Obligation calculation:** Determining the resulting net securities and payment obligations.
- **Multilateral netting:** Consolidating obligations across multiple clearing participants.
- **Settlement obligation management:** Establishing the quantities of securities and funds participants must deliver or receive.
- **Position updates:** Maintaining participant positions as additional transactions enter the clearing system.
- **Settlement coordination:** Communicating net obligations to the applicable settlement infrastructure.

Not all transactions are eligible for netting. Eligibility depends on the clearing organization, security, transaction type, and applicable processing rules.

## Gross Settlement and Net Settlement

The difference between gross and net settlement is fundamental to understanding trade netting.

### Gross Settlement

Under gross settlement, each eligible transaction is settled individually without being offset against other transactions.

For example, consider a clearing participant executing the following transactions in the same security:

| Transaction | Side | Quantity |
|---|---|---:|
| Trade 1 | Buy | 100 |
| Trade 2 | Sell | 60 |
| Trade 3 | Buy | 40 |
| Trade 4 | Sell | 20 |

Under gross settlement, the participant has:

- Total purchases: 140 shares.
- Total sales: 80 shares.

The transactions are processed individually, resulting in separate delivery and receipt obligations.

### Net Settlement

Under net settlement, eligible purchases and sales are consolidated.

For the same transactions:

$$
\text{Net Position} = \text{Purchases} - \text{Sales}
$$

$$
140 - 80 = 60
$$

The participant therefore has a net obligation to receive 60 shares.

Rather than processing the gross purchase and sale quantities independently, the clearing infrastructure can process the resulting net position.

### Comparison

| Characteristic | Gross settlement | Net settlement |
|---|---|---|
| Transaction processing | Individual transactions | Consolidated obligations |
| Offset between purchases and sales | No | Yes, where eligible |
| Number of settlement obligations | Generally higher | Generally lower |
| Gross securities movements | Generally higher | Reduced |
| Operational processing | More individual movements | Consolidated processing |
| Settlement exposure | Depends on settlement model | Depends on netting and settlement model |

Net settlement reduces settlement activity, but it does not necessarily eliminate the underlying economic exposure or all settlement risk.

## Types of Trade Netting

Trade netting can be performed using different approaches depending on the participants, obligations, and clearing infrastructure.

### Bilateral Netting

Bilateral netting consolidates obligations between two counterparties.

Instead of settling every transaction independently, the two participants calculate their aggregate obligations to each other.

For example:

- Participant A purchases 100 shares from Participant B.
- Participant A subsequently sells 40 shares to Participant B.

The resulting obligation is:

$$
100 - 40 = 60
$$

Participant A must receive 60 shares from Participant B.

The original transactions are consolidated into a single net obligation between the two participants.

Bilateral netting reduces the number of obligations between individual counterparties but does not consolidate obligations across the entire clearing participant network.

### Multilateral Netting

Multilateral netting consolidates eligible obligations across multiple participants.

Instead of calculating separate net obligations for every pair of counterparties, the clearing organization calculates each participant's aggregate position against the clearing system.

Consider three participants:

- Participant A sells 100 shares to Participant B.
- Participant B sells 70 shares to Participant C.
- Participant C sells 30 shares to Participant A.

The resulting net positions are:

| Participant | Purchases | Sales | Net position |
|---|---:|---:|---:|
| A | 30 | 100 | -70 |
| B | 100 | 70 | +30 |
| C | 70 | 30 | +40 |

The total net position is zero:

$$
-70 + 30 + 40 = 0
$$

The clearing infrastructure therefore needs to manage:

- Participant A delivering 70 shares.
- Participant B receiving 30 shares.
- Participant C receiving 40 shares.

Rather than settling three separate bilateral transactions, the clearing organization establishes the corresponding multilateral net obligations.

Multilateral netting can substantially reduce the number of settlement movements and aggregate settlement requirements.

## Netting Dimensions

Netting is not necessarily performed across every transaction belonging to a participant.

Transactions must satisfy applicable eligibility and grouping requirements.

Common dimensions include:

### Security

Transactions involving different securities cannot ordinarily be offset against each other.

For example, purchases of XYZ shares cannot be directly offset against sales of ABC shares.

Net positions are generally calculated separately for each eligible security.

### Participant

Netting depends on the participant or account to which transactions are attributed.

A clearing organization must determine which transactions belong to the same clearing participant and which obligations can be consolidated.

### Settlement Date

Transactions with different settlement dates may produce separate obligations.

A purchase settling on one date cannot necessarily offset a sale settling on another date.

### Currency

Payment obligations denominated in different currencies generally require separate processing unless the applicable clearing arrangement supports currency conversion or cross-currency netting.

### Clearing Service

Transactions may be eligible for different clearing services or processing arrangements.

For example, transactions processed through a CCP service may be netted differently from transactions handled through trade-for-trade processing.

The applicable rules determine which transactions can be consolidated.

## Position Netting and Payment Netting

Trade netting can affect both securities positions and the associated financial obligations.

### Position Netting

Position netting consolidates purchases and sales of the same security into a net securities position.

For example:

- Purchase 100 shares.
- Purchase 50 shares.
- Sell 80 shares.

The resulting position is:

$$
100 + 50 - 80 = 70
$$

The participant has a net obligation to receive 70 shares.

### Payment Netting

Payment netting consolidates monetary obligations resulting from eligible transactions.

For example:

- Payment obligation: $5,000.
- Payment obligation: $3,000.
- Payment receivable: $2,000.

The resulting net payment obligation is:

$$
5000 + 3000 - 2000 = 6000
$$

The participant must pay $6,000 rather than processing the individual payment obligations independently.

Payment netting may be performed separately from securities position netting, depending on the clearing and settlement arrangements.

In delivery-versus-payment settlement systems, the resulting securities and payment obligations are coordinated to ensure that the corresponding transfers occur together.

## Continuous Net Settlement (CNS)

Continuous Net Settlement (CNS) is a clearing and settlement arrangement in which eligible transactions are continuously incorporated into participants' net positions.

Rather than treating every transaction as an independent settlement obligation, the clearing system maintains aggregate positions for each participant and security.

As additional eligible transactions enter the system, the resulting positions are updated.

The clearing organization maintains the corresponding obligations and coordinates their eventual settlement.

### CNS Processing

The general process is:

1. Eligible transactions enter the clearing infrastructure.
2. The CCP becomes the counterparty to the transactions through the applicable legal mechanism.
3. Transactions are incorporated into participant-level positions.
4. Purchases and sales are offset against existing eligible positions.
5. Net securities and payment obligations are calculated.
6. Updated positions are communicated to clearing participants.
7. Settlement obligations are processed through the relevant settlement infrastructure.

CNS therefore combines central counterparty clearing with ongoing position management and netting.

### Continuous Position Management

The term continuous refers to the ongoing incorporation of eligible transactions into the clearing system's positions.

A participant's net position can change as additional purchases and sales are processed.

For example:

| Processing event | Transaction | Net position |
|---|---|---:|
| Initial position | None | 0 |
| Trade 1 | Buy 100 | +100 |
| Trade 2 | Sell 40 | +60 |
| Trade 3 | Buy 30 | +90 |
| Trade 4 | Sell 20 | +70 |

The participant's resulting net position is 70 shares to receive.

The clearing organization maintains the updated position rather than treating each transaction as an independent final settlement obligation.

## Trade-for-Trade Processing

Trade-for-Trade (TFT) processing is an arrangement in which transactions are processed individually rather than consolidated through a central netting mechanism.

Each transaction establishes its own settlement obligations.

For example:

| Transaction | Side | Quantity | Settlement obligation |
|---|---|---:|---|
| Trade 1 | Buy | 100 | Receive 100 shares |
| Trade 2 | Sell | 40 | Deliver 40 shares |
| Trade 3 | Buy | 30 | Receive 30 shares |
| Trade 4 | Sell | 20 | Deliver 20 shares |

Unlike CNS, these transactions are not consolidated into a single net position of 70 shares.

Trade-for-Trade processing may be used when transactions are not eligible for a particular netting service or when the applicable clearing arrangement requires individual transaction processing.

In a bilateral TFT arrangement without CCP interposition, the original counterparties retain their contractual obligations to each other until settlement.

However, TFT processing does not inherently mean that a transaction is bilaterally settled without a CCP. The counterparty arrangement depends on the applicable clearing service.

## Netting and Central Counterparty Clearing

Netting and central counterparty clearing are related but distinct functions.

Central counterparty clearing establishes the contractual relationship between the CCP and its clearing participants.

Netting consolidates eligible obligations resulting from cleared transactions.

The distinction is:

| Function | Purpose |
|---|---|
| Novation | Replaces the original bilateral contractual relationship with CCP-facing obligations. |
| Position management | Maintains participant positions resulting from cleared transactions. |
| Netting | Consolidates eligible transactions into net obligations. |
| Settlement | Transfers securities and funds to fulfill the resulting obligations. |

A CCP can operate a netting service, but central counterparty clearing does not automatically imply that every transaction is netted.

Similarly, netting can exist in bilateral clearing arrangements without a CCP.

## Examples of Trade Netting Infrastructure

### United States: NSCC Continuous Net Settlement

The National Securities Clearing Corporation (NSCC) operates Continuous Net Settlement (CNS) as its principal equity clearing service.

CNS provides:

- Central counterparty clearing for eligible transactions.
- Multilateral netting of securities positions.
- Continuous position management.
- Consolidated settlement obligations.
- Risk management through margin and collateral requirements.

Eligible transactions are incorporated into participants' net positions, and NSCC manages the resulting obligations.

Transactions that are not eligible for CNS may be processed through alternative arrangements.

### Canada: CDSX Continuous Net Settlement

CDS provides central counterparty clearing and netting services for eligible transactions through its CDSX infrastructure.

Under its CNS arrangement:

- CDS becomes the central counterparty to eligible transactions.
- Eligible purchases and sales are consolidated into net positions.
- CDS maintains the resulting participant obligations.
- Net settlement obligations are processed through CDSX.

CDSX also supports Trade-for-Trade processing for transactions that are not handled through CNS.

## Benefits and Risks of Trade Netting

### Benefits

Trade netting provides several operational and financial benefits:

- **Reduced settlement volumes:** Fewer securities and funds movements are required.
- **Reduced gross funding requirements:** Participants may need to deliver or receive only their net obligations.
- **Operational efficiency:** Consolidated obligations reduce the number of individual settlement instructions.
- **Liquidity efficiency:** Participants can offset eligible purchases and sales rather than funding every transaction independently.
- **Simplified reconciliation:** Participants can reconcile consolidated positions and settlement obligations.
- **Improved scalability:** Clearing infrastructure can process large transaction volumes without requiring independent settlement of every trade.

### Risks and Limitations

Netting also introduces important considerations:

- **Eligibility restrictions:** Not every transaction can be offset against every other transaction.
- **Settlement concentration:** Consolidated obligations may create significant dependencies on clearing infrastructure.
- **Liquidity risk:** Participants must still meet their net obligations when settlement is due.
- **Position discrepancies:** Incorrect or incomplete transaction records can result in inaccurate net positions.
- **Settlement failures:** Failure to deliver the required net securities or funds can affect the clearing process.
- **Legal enforceability:** Netting arrangements depend on applicable contractual rules and legal frameworks.

Netting reduces the number and value of settlement obligations but does not eliminate counterparty, liquidity, or settlement risk.

## Summary

Trade netting consolidates eligible executed transactions into fewer securities and payment obligations between clearing participants.

Bilateral netting consolidates obligations between two counterparties, while multilateral netting consolidates obligations across multiple participants.

Central counterparty clearing and netting are related but distinct operations: a CCP establishes the contractual counterparty relationships, while netting determines the resulting aggregate obligations.

In the United States, NSCC provides multilateral netting through its Continuous Net Settlement system.

In Canada, CDS provides CNS and Trade-for-Trade processing arrangements through CDSX.

Trade netting is therefore an important component of post-trade infrastructure, reducing settlement activity and improving the efficiency of securities clearing and settlement.
