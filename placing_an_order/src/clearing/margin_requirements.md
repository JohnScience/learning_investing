# Margin Requirements

## Overview

Margin requirements are financial obligations imposed on clearing members or other participants to protect a clearing organization, particularly a Central Counterparty (CCP), against potential losses arising from participant defaults.

A CCP becomes exposed to the risk that a clearing member may be unable to fulfil its obligations. For example, if a clearing member defaults while holding an open position, the CCP may need to close or transfer that position under unfavorable market conditions.

Margin provides financial resources to cover potential losses during this process.

Margin requirements are generally calculated using the risk characteristics of a participant's positions, including:

- Market value and volatility of the underlying securities.
- Position size and concentration.
- Liquidity of the instruments.
- Potential price movements during the period required to close or hedge positions.
- Correlations and offsets between eligible positions.
- Other risks defined by the clearing organization's methodology.

Margin is not a fee for using clearing services. It is a risk-management resource intended to protect the clearing system.

## Purpose of Margin

Margin requirements serve several purposes:

1. **Counterparty risk mitigation** — reduce the potential financial loss resulting from a clearing member's default.
2. **Loss coverage** — provide resources that can be used to cover adverse market movements and costs associated with closing or transferring positions.
3. **Financial discipline** — ensure participants maintain sufficient financial resources relative to the risks they introduce into the clearing system.
4. **System stability** — reduce the likelihood that one participant's failure will cause losses to other participants or destabilize the clearing organization.

Margin requirements are particularly important for CCPs because the CCP becomes the central counterparty to cleared transactions.

## Types of Margin

Different margin categories address different sources and time horizons of risk.

### Initial Margin

Initial margin is collected to cover potential future losses that could arise between the last successful margin collection and the time when a defaulted participant's positions can be closed or transferred.

The calculation generally considers:

- Potential adverse market movements.
- Position size and composition.
- Market volatility.
- Liquidity and the time required to close positions.
- Correlations between positions, where recognized by the methodology.

Initial margin is generally based on a risk model designed to estimate potential losses over a specified risk horizon and confidence level.

For example, a CCP may estimate the potential loss associated with a portfolio under a range of adverse market scenarios and require the participant to provide sufficient margin to cover the modeled exposure.

Initial margin is not intended to predict the exact amount of a future loss. It is a risk buffer calculated under a defined methodology.

### Variation Margin

Variation margin addresses changes in the market value of positions after they have been established.

As market prices change, the economic value of a participant's positions changes as well. Variation margin transfers funds to account for these changes.

For example:

- A participant holds a position that benefits from an increase in a security's price.
- The market price decreases.
- The position loses value.
- The participant may be required to pay variation margin to cover the resulting loss.

Variation margin is generally calculated using changes in the marked-to-market value of positions.

Depending on the clearing arrangement, variation margin may be collected or paid at defined intervals, including intraday intervals when necessary.

### Additional and Special Margin

Clearing organizations may impose additional margin requirements when standard margin calculations do not sufficiently reflect particular risks.

Examples include:

- **Concentration margin** — addresses the additional risk associated with unusually large positions that may be difficult to liquidate.
- **Liquidity margin** — accounts for the potential costs and risks of closing positions in less liquid markets.
- **Volatility-related margin** — responds to elevated or rapidly changing market volatility.
- **Wrong-way risk adjustments** — address situations where a participant's creditworthiness and its exposure to the clearing organization may deteriorate together.
- **Event-related margin** — addresses risks associated with specific market events or unusual conditions.

The terminology and treatment of these requirements vary between clearing organizations.

## Margin Calculation

Margin calculations are intended to estimate the financial resources required to cover potential losses associated with a participant's cleared positions.

The exact methodology depends on the clearing organization, clearing service, and asset class.

### Portfolio-Based Calculations

Many CCPs calculate margin based on a participant's overall portfolio rather than treating every position independently.

This approach allows the model to account for relationships between positions.

For example:

- A participant holds a long position in one security.
- The participant also holds a short position in another security.
- The two positions may have partially offsetting market risks.
- If the CCP's methodology recognizes the relationship, the resulting margin requirement may be lower than the sum of the independently calculated requirements.

However, offsets are not necessarily recognized in full. The clearing organization determines which positions can offset one another and under what conditions.

### Risk Factors

Common inputs to margin calculations include:

| Risk factor | Description |
|---|---|
| Price volatility | Expected magnitude of adverse price movements |
| Position size | Amount of exposure associated with a position |
| Concentration | Risk arising from large or concentrated positions |
| Liquidity | Difficulty and cost of closing positions |
| Correlation | Relationships between price movements of different instruments |
| Risk horizon | Period over which potential losses are estimated |
| Confidence level | Statistical threshold used by the risk model |

### Simplified Example

Assume a participant holds a portfolio of securities with a current market value of $100,000.

A simplified hypothetical risk model estimates that the portfolio could lose up to 8% of its value under the selected adverse market scenarios.

The resulting initial margin estimate would be:

$$
\text{\textdollar}100,000 \times 0.08 = \text{\textdollar}8,000
$$

The participant would therefore be required to provide $8,000 in initial margin.

This is an illustrative calculation, not a representation of any particular CCP's actual methodology. Real margin models may incorporate multiple scenarios, position-level adjustments, liquidity considerations, offsets, and other risk factors.

## Margin Calls

A margin call is a request from a clearing organization or other relevant intermediary for a participant to provide additional margin.

Margin calls can occur when:

- Market movements increase the risk associated with existing positions.
- The value of eligible collateral decreases.
- A participant's positions become more concentrated.
- The clearing organization changes its risk parameters.
- Intraday risk monitoring identifies an increased exposure.

A margin call generally specifies the amount required, the applicable deadline, and the permitted means of meeting the obligation.

Participants must satisfy margin calls within the deadlines established by the applicable rules and procedures.

Failure to meet a margin call can constitute a default or other breach of clearing requirements, depending on the applicable rules.

## Margin Lifecycle

Margin requirements are not necessarily calculated only once when a transaction is cleared. They are monitored and recalculated as positions, market conditions, and risk parameters change.

A simplified lifecycle is:

1. **Position establishment** — executed transactions are accepted into the relevant clearing service.
2. **Risk assessment** — the clearing organization evaluates the participant's resulting positions and exposures.
3. **Margin calculation** — the applicable risk methodology determines the required margin.
4. **Margin collection** — the participant provides the required financial resources.
5. **Ongoing monitoring** — positions and market conditions are monitored for changes in risk.
6. **Margin recalculation** — new requirements are calculated when necessary, including during intraday risk cycles.
7. **Margin call** — the participant is requested to provide additional resources if its available margin is insufficient.
8. **Release or adjustment** — excess margin may be released or requirements adjusted when the relevant risk decreases, subject to applicable rules.

## Margin and Collateral

Margin and collateral are related but distinct concepts.

- **Margin** is the financial requirement imposed to cover specified risks.
- **Collateral** is the cash or other eligible assets provided to satisfy that requirement or secure other obligations.

For example, a clearing organization may require a participant to maintain $10,000 in margin. The participant may satisfy this requirement by providing eligible cash or securities, depending on the clearing organization's collateral rules.

Collateral eligibility, valuation, haircuts, concentration limits, custody, and substitution are covered separately in [Collateral Management](collateral_management.md).

## Margin in US and Canadian Clearing

Margin methodologies and obligations differ between clearing organizations and services.

### United States

The National Securities Clearing Corporation (NSCC), a subsidiary of the Depository Trust & Clearing Corporation (DTCC), operates clearing services that include the Continuous Net Settlement (CNS) system.

NSCC manages the financial risks associated with its clearing members through margin and other risk-management resources.

Its risk framework includes the use of clearing fund requirements and other financial safeguards. The specific calculation and treatment of these requirements depend on NSCC's rules and applicable clearing services.

Other US clearing organizations, including options and futures clearinghouses, use margin methodologies appropriate to their products and risk profiles.

### Canada

In Canada, CDS Clearing and Depository Services Inc. operates CDSX; see [US and Canadian Settlement Systems](../settlement/us_and_canadian_settlement_systems.md).

Margin and other risk-management requirements depend on the relevant CDS service, participant obligations, and applicable rules.

Canadian equity clearing arrangements should not be assumed to use exactly the same margin models or terminology as NSCC.

## Margin and Default Risk

Margin is one component of a clearing organization's broader risk-management framework.

If a participant defaults, the clearing organization may use available margin and other financial resources to address losses and manage the defaulted positions.

Margin is not necessarily sufficient to cover every possible loss. Extreme market movements, liquidity disruptions, and other exceptional circumstances may result in losses exceeding the margin collected.

CCPs therefore maintain additional financial safeguards and default-management procedures.

The treatment of margin and other resources during a default is covered in [Default Management](default_management.md).

## Summary

Margin requirements ensure that clearing participants provide financial resources proportionate to the risks associated with their cleared positions.

The main categories include:

- **Initial margin** — covers potential future losses during the period required to manage a defaulted participant's positions.
- **Variation margin** — accounts for changes in the market value of positions.
- **Additional margin** — addresses risks not sufficiently captured by standard calculations.

Margin requirements are continuously monitored and may change as positions and market conditions evolve. They are a central component of CCP risk management, alongside collateral management, financial safeguards, and default-management procedures.

## Review Questions

1. How do initial and variation margin address different sources of risk?
2. Why might portfolio-based margin differ from the sum of position-level margin requirements?
3. How do margin and collateral differ in a clearing obligation?
4. Why can a participant meet every collected margin requirement and still face loss in extreme market conditions?
