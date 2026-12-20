# US and Canadian Settlement Systems

## Overview

The United States and Canada both use electronic clearing, depository, and payment infrastructure for securities settlement. Their organizations and operating rules differ, even though many equity transactions in both markets follow a T+1 settlement cycle.

## United States

The Depository Trust & Clearing Corporation (DTCC) is the parent of several post-trade entities, including:

- **National Securities Clearing Corporation (NSCC):** Clears eligible securities transactions and operates Continuous Net Settlement (CNS).
- **The Depository Trust Company (DTC):** Provides depository and book-entry securities settlement services.

For eligible CNS activity, NSCC nets obligations by security and member. Securities deliveries are processed through DTC accounts. DTC and NSCC consolidate applicable funds obligations and settle them through the Federal Reserve's National Settlement Service using settling banks.

Other processing arrangements and infrastructures exist; not every US securities transaction is cleared through CNS or settled at DTC.

## Canada

CDS Clearing and Depository Services Inc. is a subsidiary of The Canadian Depository for Securities Limited. The subsidiary provides clearing, settlement, and depository services and operates CDSX, which supports eligible Canadian securities processing, including continuous net settlement and trade-for-trade settlement.

CDSX participants settle eligible cash and securities obligations under CDS rules and the relevant payment arrangements. Different instruments and transactions can follow different processing paths; not every Canadian transaction is processed through the same CDS service.

## Comparison

| Feature | United States | Canada |
|---|---|---|
| Standard cycle for many equity trades | T+1 | T+1 |
| Example clearing service | NSCC CNS | CDS continuous net settlement |
| Example securities settlement infrastructure | DTC | CDSX |
| Example of another processing path | Eligible transactions processed outside CNS | Trade-for-trade settlement |
| Cash arrangements | DTC and NSCC net funds settlement through settling banks and the Federal Reserve | CDS payment arrangements under applicable rules |

See [Settlement Cycle and Timing](settlement_cycle_and_timing.md) for the transition dates, exceptions, and business-day calendars.

## Cross-Border Considerations

Cross-border transactions can involve different intermediaries, currencies, holidays, cutoffs, and legal frameworks. A security traded in one market may require access to another depository or a cross-border custody arrangement. Participants should confirm the applicable settlement location and instructions for the specific trade.

See [Settlement Cycle and Timing](settlement_cycle_and_timing.md), [Central Securities Depositories](central_securities_depositories.md), and [Custodians and Settlement Banks](custodians_and_settlement_banks.md).

## References

- [DTCC: CNS](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-clearing/cns)
- [DTCC: End-of-Day Funds Settlement](https://www.dtcc.com/products-and-services/clearing-settlement-services/equities-settlement/end-of-day-funds-settlement)
- [CDS: Trade Clearing and Settlement](https://www.cds.ca/participants/settlement-and-clearing/trade-clearing-and-settlement?lang=en)
- [Bank of Canada: Clearing and Settlement Systems](https://www.bankofcanada.ca/core-functions/financial-system/clearing-and-settlement-systems/)
- [SEC: T+1 settlement FAQ](https://www.sec.gov/exams/educationhelpguidesfaqs/t1-faq)
- [Canadian Securities Administrators: T+1 transition](https://www.securities-administrators.ca/news/csa-announces-adoption-of-amendments-to-national-instrument-24-101-institutional-trade-matching-and-settlement/)

## Review Questions

1. How do NSCC/DTC and CDS/CDSX divide clearing and securities settlement roles in their respective markets?
2. Why can T+1 be shared across the US and Canada while payment and infrastructure arrangements differ?
3. What additional risks arise when a transaction spans two clearing, depository, or currency systems?
