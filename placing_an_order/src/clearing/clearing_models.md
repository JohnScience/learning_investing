# Clearing Models

## Overview

A clearing model defines how executed trades are processed, how obligations between counterparties are established, and how counterparty risk is managed before settlement.

Different financial instruments generate different contractual obligations and risk exposures. Consequently, transactions involving equities, options, futures, bonds, and derivatives may be subject to different clearing arrangements, risk-management requirements, and clearing infrastructure.

### How instruments relate to clearing

The characteristics of a financial instrument influence several aspects of clearing:

1. **Obligation structure:** An equity trade creates obligations to deliver shares and cash. Derivative contracts may create additional or ongoing contractual obligations, depending on their terms.
2. **Risk profile:** Different instruments expose participants to different types of market and counterparty risk.
3. **Margin requirements:** Futures and options, for example, may require margin to cover potential losses arising from changes in market value and exposure.
4. **Netting eligibility:** Clearing organizations define which transactions and positions can be netted together under their rules.
5. **Clearing infrastructure:** Different instruments may be supported by different clearing organizations, systems, and processing arrangements.

For example, US equities are commonly cleared through the National Securities Clearing Corporation (NSCC), which operates the Continuous Net Settlement (CNS) system. US futures, by contrast, are cleared through futures clearing organizations such as CME Clearing.

## Common Clearing Models

The two fundamental counterparty clearing models are:

- **Central Counterparty (CCP) Clearing:** A central counterparty interposes itself between the original counterparties, becoming the buyer to every seller and the seller to every buyer.
- **Bilateral Clearing:** The original counterparties retain their contractual obligations to each other without a central counterparty interposing itself.

These models differ in how counterparty exposure is structured, how obligations are managed, and which institutions assume responsibility for managing the resulting risks.

### Central Counterparty Clearing

In central counterparty clearing, the CCP becomes the counterparty to both sides of eligible transactions through a mechanism such as **novation** or **open offer**. Each clearing participant faces the CCP, which manages its resulting exposure through margin, collateral, and other risk controls.

**Advantages:**

- Reduces direct bilateral counterparty exposure.
- Can enable multilateral netting across eligible transactions.
- Centralizes counterparty risk management.
- Standardizes post-trade processing.

**Considerations:**

- Concentrates counterparty risk within the CCP.
- Requires clearing participants to meet margin and collateral requirements.
- Introduces operational and membership dependencies on the clearing organization.

See [Central Counterparties](central_counterparties.md) for more details.

### Bilateral Clearing

In bilateral clearing, the original counterparties retain their contractual obligations to each other without a CCP interposing itself.

For example, when a buyer and seller execute a transaction:

- The buyer remains obligated to deliver payment to the seller.
- The seller remains obligated to deliver securities to the buyer.

The counterparties, or their respective intermediaries, manage the resulting obligations through bilateral agreements and applicable post-trade infrastructure.

Bilateral arrangements may include:

- Trade confirmation and matching.
- Bilateral exposure calculations.
- Collateral agreements.
- Credit limits and counterparty risk controls.
- Settlement instructions.

**Advantages:**

- Allows counterparties to maintain direct contractual relationships.
- Can accommodate customized contractual arrangements.
- Does not require CCP membership or central counterparty interposition.

**Considerations:**

- Counterparties retain direct exposure to one another.
- Risk management may be fragmented across multiple relationships.
- Bilateral reconciliation and collateral management can become operationally complex.

Bilateral clearing is common in certain over-the-counter (OTC) markets and other arrangements where trades are not centrally cleared.

## Gross and Net Clearing

Another important distinction concerns how obligations are calculated and consolidated.

This is a separate dimension from whether trades are cleared through a CCP or bilaterally. Both CCP and bilateral arrangements can involve gross or net processing, depending on their rules and procedures.

Under gross processing, obligations remain separate; under net processing, eligible obligations are consolidated. Netting may occur bilaterally or multilaterally and can reduce the transfers required for settlement. See [Trade Netting](trade_netting.md) for worked examples and eligibility dimensions.

### Comparison

| Characteristic | United States | Canada |
|---|---|---|
| Primary clearing organization | NSCC | CDS |
| Main infrastructure | NSCC CNS | CDSX |
| CCP clearing | Yes, through CNS | Yes, through CNS |
| Netting | Multilateral netting through CNS | Netting through CNS |
| Alternative processing | TFT and multilateral net balance methods for applicable transactions | Trade-for-Trade (TFT) |
| CCP interposition in CNS | Yes | Yes |
| Original counterparty exposure in TFT | Depends on the applicable processing and contractual arrangement | Retained until settlement |

The predominant model in both markets is CCP clearing with netting of eligible equity transactions. However, neither market requires every transaction to follow the same processing arrangement.

It is important to distinguish the availability of trade-for-trade processing from bilateral clearing as a general contractual model. In particular, the Canadian CDSX TFT arrangement explicitly operates without pre-settlement novation, whereas the precise treatment of non-CNS transactions in the US depends on the applicable NSCC processing method.

## Comparison

| Characteristic | CCP Clearing | Bilateral Clearing |
|---|---|---|
| Counterparty relationship | Each clearing participant faces the CCP for cleared transactions | Original counterparties retain direct contractual obligations |
| Interposition | CCP interposes itself through novation, open offer, or another applicable mechanism | No CCP interposition |
| Counterparty risk | Managed centrally by the CCP | Managed bilaterally |
| Margin requirements | Defined by CCP rules | Defined by bilateral agreements, where applicable |
| Netting | May support multilateral netting | May support bilateral netting |
| Default management | CCP-managed default procedures | Managed by counterparties under applicable agreements |

Gross and net processing are not mutually exclusive with these models. A CCP can process gross or net obligations, and bilateral arrangements can also incorporate netting.

## Clearing Model Selection

The applicable clearing arrangement depends on several factors:

- **Market structure:** Exchanges and OTC markets may use different clearing arrangements.
- **Instrument type:** Equities, derivatives, and fixed-income instruments may have different clearing requirements and processing infrastructure.
- **Regulatory requirements:** Certain transactions or market participants may be subject to mandatory clearing obligations.
- **Counterparty arrangements:** Participants may have different contractual and clearing relationships.
- **Risk management:** The clearing arrangement determines how counterparty exposure, collateral, and defaults are managed.
- **Clearing infrastructure:** Access to CCPs and clearing organizations influences the available arrangements.

A market may support multiple clearing arrangements across different instruments and transaction types. The applicable model is determined by the relevant market rules, clearing organization procedures, regulatory requirements, and contractual relationships.

## Summary

Central counterparty and bilateral clearing describe how contractual obligations and counterparty exposure are structured.

Gross and net processing describe how resulting obligations are calculated and consolidated.

These are complementary rather than competing classifications. Understanding both is essential for describing how executed trades progress through clearing and toward settlement.

## Review Questions

1. How do CCP and bilateral clearing differ in counterparty relationships?
2. Why are gross-versus-net processing independent of CCP-versus-bilateral clearing?
3. How can the same clearing market support both netting and trade-for-trade arrangements?