# Trade Capture and Matching

## Overview

Trade capture and matching are post-trade processing functions through which clearing organizations receive executed transaction information, validate submitted trade records, and establish the transactions eligible for subsequent clearing.

After an exchange or trading venue executes a transaction, information about the resulting trade must be transmitted to the relevant clearing infrastructure.

The clearing organization captures this information, processes it according to applicable rules, and identifies discrepancies between submitted transaction records where matching is required.

Trade capture and matching provide the foundation for subsequent clearing operations, including central counterparty clearing, trade netting, position management, and settlement.

The principal functions include:

- **Trade submission:** Receiving executed transaction information from exchanges, trading venues, and clearing participants.
- **Trade capture:** Recording submitted transactions within the clearing infrastructure.
- **Trade validation:** Checking transaction details, eligibility, and applicable processing requirements.
- **Trade matching:** Comparing corresponding transaction records to establish whether their details agree.
- **Exception handling:** Identifying and resolving discrepancies, incomplete submissions, and rejected transactions.
- **Trade acceptance:** Establishing which transactions have been accepted for subsequent clearing processing.

Not every clearing arrangement requires participants to submit matching bilateral trade records. Depending on the market infrastructure, transactions may be submitted centrally by trading venues or processed through other arrangements.

## Trade Capture

Trade capture is the process of receiving and recording information about executed transactions within the clearing infrastructure.

Trade information may originate from:

- Exchanges and regulated trading venues.
- Alternative trading systems and other execution venues.
- Broker-dealers and executing brokers.
- Clearing participants.
- Other authorized transaction reporting or processing systems.

The submission method depends on the clearing organization's operating model and the applicable market rules.

### Sources of Trade Information

**Exchange-Submitted Trades**

In exchange-based trading, the exchange or trading venue may transmit executed transaction information directly to the clearing organization.

The exchange has already matched the buy and sell orders and generated the corresponding execution records.

The clearing organization receives these records and processes them for clearing eligibility and subsequent operations.

**Participant-Submitted Trades**

Some clearing arrangements require clearing participants or their representatives to submit transaction information.

For example, participants may submit trade records through electronic interfaces or other approved submission mechanisms.

Depending on the arrangement, the clearing organization may need to compare submissions from both sides of a transaction.

**Centralized Trade Capture**

Some clearing organizations provide centralized trade capture services that aggregate transaction information from multiple trading venues and participants.

These services provide a common processing infrastructure for receiving, validating, and distributing transaction records.

For example, NSCC operates Universal Trade Capture (UTC), which receives eligible transaction information from exchanges and other sources and distributes processed trade information to relevant participants.

## Trade Information

A captured trade record contains the information necessary to identify and process an executed transaction.

Typical fields include:

| Field | Description |
|---|---|
| Security identifier | Identifies the traded security, such as a CUSIP or ISIN. |
| Symbol | Trading symbol of the security. |
| Trade date | Date on which the transaction was executed. |
| Settlement date | Date on which the transaction is scheduled to settle. |
| Buyer | Identifies the buying participant or relevant account. |
| Seller | Identifies the selling participant or relevant account. |
| Quantity | Number of securities traded. |
| Execution price | Price at which the transaction was executed. |
| Trade value | Monetary value of the transaction. |
| Trade identifier | Identifier used to reference the transaction. |
| Trading venue | Exchange or other venue where the transaction was executed. |
| Trade conditions | Additional information affecting processing or eligibility. |

The actual fields and identifiers vary between clearing organizations and transaction types.

Some records also contain information about commissions, settlement instructions, account classifications, or other processing requirements.

## Trade Validation

Before a transaction proceeds through clearing, the clearing organization applies validation rules to determine whether the submitted information is acceptable.

Validation may include:

- **Data integrity:** Checking that required fields are present and correctly formatted.
- **Security eligibility:** Verifying that the security can be processed through the applicable clearing service.
- **Participant eligibility:** Checking whether the relevant participants are authorized to submit or clear the transaction.
- **Transaction eligibility:** Determining whether the transaction qualifies for the selected clearing arrangement.
- **Trade consistency:** Checking that transaction details satisfy applicable processing rules.
- **Settlement requirements:** Validating relevant settlement dates, currencies, and other applicable conditions.
- **Duplicate detection:** Identifying potentially duplicated transaction submissions.

A transaction that fails validation may be rejected, suspended, or directed to an exception-handling process.

Validation does not necessarily mean that the transaction has been matched against another participant's submission. These are separate processing operations.

## Trade Matching

Trade matching is the process of comparing transaction records to establish whether they represent the same transaction and contain consistent information.

In arrangements where both sides submit trade information independently, the clearing organization compares the corresponding records.

For example, consider a transaction in which Broker A sells 100 shares of XYZ to Broker B.

Broker A submits:

| Field | Value |
|---|---|
| Security | XYZ |
| Side | Sell |
| Quantity | 100 |
| Price | $50.00 |
| Trade date | December 18 |

Broker B submits:

| Field | Value |
|---|---|
| Security | XYZ |
| Side | Buy |
| Quantity | 100 |
| Price | $50.00 |
| Trade date | December 18 |

The clearing organization compares the submitted information and determines whether the records correspond to the same transaction.

If the relevant fields agree, the records can be considered matched under the applicable rules.

If discrepancies exist, the transaction may be placed into an exception-handling process.

### Matching Criteria

Matching criteria depend on the clearing organization's rules and the applicable transaction type.

Common comparison fields include:

- Security identifier.
- Buyer and seller identities.
- Transaction quantity.
- Execution price.
- Trade date.
- Settlement date.
- Currency.
- Trade reference or execution identifier.
- Relevant transaction conditions.

Not every field must necessarily match exactly. Some fields may be normalized, derived, or evaluated according to specific business rules.

### Matching Outcomes

Trade matching can produce several outcomes:

**Matched**

The submitted records correspond to the same transaction and satisfy the applicable matching requirements.

**Unmatched**

The clearing organization cannot identify a corresponding record or detects a discrepancy between submissions.

**Partially Matched**

Some transaction details agree, but one or more fields or quantities remain unresolved.

**Rejected**

The transaction fails a validation or processing requirement and cannot proceed through the intended clearing arrangement.

**Pending**

The transaction is awaiting additional information, a corresponding submission, or further processing.

The exact terminology and available statuses vary between clearing systems.

## Trade Discrepancies and Exception Handling

Discrepancies can arise when the transaction information submitted by different participants does not agree.

Common examples include:

- Different security identifiers.
- Incorrect transaction quantities.
- Inconsistent execution prices.
- Different trade or settlement dates.
- Incorrect buyer or seller identifiers.
- Missing transaction records.
- Duplicate submissions.
- Inconsistent transaction conditions.

The clearing organization identifies these discrepancies and applies the relevant exception-handling procedures.

Participants compare submissions with original execution records and correct or supply information where permitted. See [Clearing Failures and Exceptions](clearing_failures_and_exceptions.md) for the general investigation and escalation process.

Trade discrepancies should be distinguished from execution corrections and cancellations.

Execution corrections and cancellations originate from the trading or execution process and may result in updated transaction information being transmitted to clearing.

By contrast, clearing exceptions concern the processing and consistency of transaction information within the clearing infrastructure.

Trade matching compares records of an executed transaction. [Settlement matching](../settlement/settlement_matching_and_confirmation.md) compares delivery and payment instructions; the two controls are not interchangeable.

## Centralized and Bilateral Trade Capture Models

Trade capture and matching can operate differently depending on the clearing model.

### Centralized Trade Submission

In centralized trade submission, an exchange or trading venue provides transaction information directly to the clearing organization.

The clearing organization receives the executed trade records and distributes the relevant information to clearing participants.

The participants do not necessarily need to submit separate matching records for the same transaction.

This model is common in exchange-traded equity markets.

### Bilateral Trade Submission and Matching

In bilateral submission arrangements, both sides of a transaction submit their respective trade records.

The clearing organization compares these submissions and determines whether they represent the same transaction.

Unmatched or inconsistent records are handled through exception procedures.

This model is particularly relevant to certain over-the-counter (OTC) markets and other transaction arrangements where both counterparties independently report their trades.

### Comparison

| Characteristic | Centralized submission | Bilateral submission |
|---|---|---|
| Trade information source | Exchange or trading venue | Both transaction counterparties |
| Number of primary submissions | Typically one centralized trade record | Typically two corresponding records |
| Matching requirement | Not necessarily required between participant submissions | Required to establish agreement |
| Main processing responsibility | Capture, validation, distribution | Capture, validation, comparison |
| Typical application | Exchange-traded transactions | Certain OTC transactions |

These are conceptual models. Actual clearing systems may combine centralized reporting, participant submissions, and additional matching procedures.

## Examples of Trade Capture Infrastructure

### United States: NSCC Universal Trade Capture (UTC)

NSCC operates Universal Trade Capture (UTC), a centralized trade capture service within DTCC's clearing infrastructure.

UTC receives transaction information from exchanges and other eligible sources.

Its functions include:

- Receiving trade information.
- Validating transaction records.
- Processing and distributing captured transactions.
- Making eligible transactions available for subsequent CNS processing.
- Supporting alternative processing arrangements for transactions that do not enter CNS.

UTC provides a centralized mechanism for collecting and processing trade information across participating trading venues.

### Canada: CDSX

CDSX provides trade processing and clearing functionality within Canada's principal securities clearing and settlement infrastructure.

Transactions enter CDSX through applicable submission and processing arrangements.

Depending on the transaction type and clearing arrangement, CDS processes transactions through CNS or Trade-for-Trade mechanisms.

Trade processing and validation establish the information required for subsequent clearing and settlement operations.

## Summary

Trade capture and matching are fundamental post-trade processing functions that establish the transaction information used by clearing organizations.

Trade capture receives and records executed transaction information from exchanges, trading venues, and other authorized participants.

Trade validation checks transaction information against applicable processing and eligibility requirements.

Trade matching compares corresponding transaction submissions where required to identify discrepancies and establish agreement between records.

Once accepted, transactions can proceed through central counterparty clearing, trade netting, and settlement according to the applicable clearing arrangements.

In the United States, NSCC's Universal Trade Capture provides centralized trade capture and processing services. In Canada, CDSX provides trade processing functionality within the country's securities clearing and settlement infrastructure.

## Review Questions

1. How do trade capture and trade matching serve different processing purposes?
2. Why might centralized submission eliminate the need for two bilateral records?
3. How can a trade remain well captured but still fail a clearing eligibility or matching requirement?
4. Why should clearing discrepancies be distinguished from execution corrections?