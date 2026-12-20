# Collateral Management

## Overview

Collateral management is the process of accepting, valuing, monitoring, holding, and releasing financial assets provided by clearing participants to secure their obligations.

Clearing organizations, particularly Central Counterparties (CCPs), require participants to provide financial resources to protect against potential losses arising from their clearing activities.

These resources may include:

- Cash.
- Government securities.
- Other eligible debt securities.
- Other financial instruments accepted under the applicable collateral rules.

Collateral is used to satisfy margin requirements and, depending on the clearing arrangement, may also secure other financial obligations.

Collateral management ensures that the assets supporting these obligations remain eligible, sufficiently valuable, and available when required.

## Purpose of Collateral Management

Collateral management serves several purposes:

1. **Securing obligations** — provides assets that can be used to cover financial obligations if a participant fails to meet them.
2. **Maintaining adequate coverage** — ensures the value of posted collateral remains sufficient relative to applicable requirements.
3. **Managing collateral risk** — limits exposure to fluctuations in the value, liquidity, and credit quality of collateral assets.
4. **Ensuring availability** — maintains the ability to access or liquidate collateral when necessary.
5. **Operational control** — tracks collateral ownership, allocation, custody, transfers, and releases.

Collateral management is therefore an important part of the broader clearing risk-management framework.

## Types of Collateral

Clearing organizations define which assets participants may provide as collateral.

Eligibility depends on the clearing organization's rules, the relevant service, and the risk characteristics of the assets.

### Cash

Cash is commonly accepted as collateral because its value is relatively stable and it can be used directly to meet payment obligations.

Accepted currencies may include:

- US dollars.
- Canadian dollars.
- Other currencies permitted by the clearing organization.

Foreign-currency cash may be subject to additional valuation adjustments because exchange-rate movements can affect its value relative to the currency of the secured obligation.

### Government Securities

Government securities are commonly accepted as collateral because they are generally liquid and have relatively low credit risk.

Examples include:

- US Treasury securities.
- Government of Canada bonds and treasury bills.
- Other eligible sovereign debt instruments.

Their market value can fluctuate, so clearing organizations apply valuation adjustments.

### Other Eligible Securities

Depending on the clearing organization's rules, additional securities may be accepted.

These may include:

- Certain high-quality corporate debt securities.
- Other eligible fixed-income instruments.
- Selected securities subject to stricter eligibility and valuation requirements.

Not every security that is publicly traded is eligible collateral. Eligibility is determined by the clearing organization's risk framework.

## Collateral Eligibility

Collateral eligibility defines which assets can be accepted to satisfy a participant's financial obligations.

Clearing organizations evaluate assets based on several characteristics:

| Characteristic | Purpose |
|---|---|
| Credit quality | Evaluates the likelihood of default by the issuer |
| Market liquidity | Assesses how easily an asset can be sold |
| Price volatility | Measures the risk of adverse valuation changes |
| Maturity | Considers exposure to changes in value over time |
| Currency | Evaluates exchange-rate exposure |
| Concentration | Limits excessive dependence on a particular asset or issuer |
| Legal enforceability | Ensures the collateral can be accessed and realized when required |

Eligibility rules may differ between clearing services and may change as market conditions evolve.

## Collateral Valuation

Collateral is generally valued using its current market value, adjusted according to the clearing organization's valuation methodology.

A simplified collateral valuation is:

$$
V_{\text{adjusted}} =
V_{\text{market}} \times (1-h)
$$

Where:

- $V_{\text{adjusted}}$ is the value recognized by the clearing organization.
- $V_{\text{market}}$ is the current market value.
- $h$ is the applicable haircut expressed as a decimal.

For example, assume a participant provides government securities with a market value of $100,000.

If the applicable haircut is 5%:

$$
100,000 \times (1-0.05) = 95,000
$$

The clearing organization recognizes $95,000 of collateral value.

The haircut accounts for the possibility that the securities may lose value before they can be liquidated.

Actual valuation methodologies may also incorporate currency adjustments, accrued interest, pricing sources, valuation timing, and other factors.

## Haircuts

A haircut is a reduction applied to the market value of collateral when determining the amount of financial protection recognized by a clearing organization.

Haircuts account for risks such as:

- Market price fluctuations.
- Liquidity limitations.
- Credit deterioration.
- Foreign-exchange movements.
- The time required to liquidate an asset.

Different collateral types may receive different haircuts.

For example:

| Collateral type | Illustrative haircut |
|---|---:|
| Cash in the required currency | 0% |
| Short-term government securities | 2% |
| Longer-term government securities | 5% |
| Eligible corporate debt | 10% |

These figures are hypothetical and do not represent actual NSCC or CDS schedules.

Generally, assets with greater price volatility, lower liquidity, or greater credit risk receive larger haircuts.

Haircuts reduce the risk that collateral will become insufficient before it can be used.

## Concentration Limits

Clearing organizations may impose concentration limits to prevent participants from relying excessively on a particular type of collateral.

For example, a participant may be restricted from satisfying most of its collateral requirement using securities issued by a single issuer.

Concentration limits help reduce the risk that a single adverse event will significantly reduce the value of a participant's collateral.

Potential concentration dimensions include:

- Issuer.
- Security type.
- Currency.
- Maturity.

Limits depend on the clearing organization's rules and may apply alongside eligibility requirements and haircuts. A participant that exceeds a limit may need to provide other eligible collateral or adjust its allocation.

## Monitoring and Release

Participants and clearing organizations monitor collateral values, eligibility, and concentration as prices, positions, and requirements change. If recognized collateral becomes insufficient, the participant may need to provide additional eligible assets by the applicable deadline.

Collateral may be substituted or released when permitted by the clearing organization's rules, provided the remaining assets continue to satisfy applicable obligations. Transfers, custody records, and recognized values must be reconciled; see [Clearing Reconciliation](clearing_reconciliation.md).

## Summary

Collateral management makes eligible assets available to secure clearing obligations. Valuation adjustments, concentration limits, and ongoing monitoring help ensure that those assets remain adequate and available.

## Review Questions

1. Why might a high-quality security receive a haircut before its value is recognized?
2. How do eligibility, valuation, and concentration limits address different collateral risks?
3. How can collateral remain sufficient in one dimension while failing in another?
4. What operational records must be reconciled when collateral is substituted or released?
