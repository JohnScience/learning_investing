# How Brokers Communicate with Exchanges

Brokers communicate with exchanges through dedicated electronic trading interfaces, commonly called exchange gateways. These interfaces allow brokers to submit orders, modify or cancel them, receive execution reports, and synchronize order state.

A broker generally relies on the exchange's matching engine to pair buy and sell orders according to the venue's rules. Priority is not always based solely on price and time; see [Order Matching Process](order_matching_process.md).

The broker connects to the exchange's trading infrastructure using protocols and connectivity arrangements approved by that exchange.

## FIX protocol

One common protocol is the FIX (Financial Information eXchange) protocol, which standardizes the electronic communication of trade-related messages between brokers and exchanges. It's widely adopted across global financial markets for its reliability and interoperability.

## Nasdaq: OUCH and ITCH

Nasdaq provides OUCH for order entry and updates on submitted orders. Its TotalView-ITCH feed distributes market data; it is not an order-entry interface. See Nasdaq's [OUCH specification](https://www.nasdaqtrader.com/content/technicalsupport/specifications/TradingProducts/OUCH5.0.pdf) and [TotalView-ITCH specification](https://beta.nasdaqtrader.com/content/technicalsupport/specifications/dataproducts/NQTVITCHSpecification.pdf).

## Toronto Stock Exchange and TSX Venture Exchange: TMX

Toronto Stock Exchange and TSX Venture Exchange provide electronic market access through TMX.

The TMX ecosystem includes:
|Interface|Purpose|
|---------|-------|
|TSX FIX|Standardized order-entry and trade messaging|
|Access vendors|Network connectivity and trading infrastructure|
|OMS/EMS vendors|Order and execution management platforms|
|Gateway Test Environment|Testing and certification|

## Montreal Exchange: SAIL, HSVF

The Montreal Exchange provides electronic market access through SAIL (Securities Automated Interface for Listing) and HSVF (High-Speed Vendor Feed). These protocols facilitate order submission, modification, cancellation, and real-time market data dissemination.

## Other exchanges

Other exchanges may have their own native protocols and connectivity requirements, but the underlying principle remains the same: brokers use standardized electronic interfaces to communicate with exchanges, ensuring accurate and timely order execution.

## Interface kinds

There are actually three separate interfaces worth understanding:
|Interface|What it provides|
|---------|------------------|
|Order-entry interface|Submit, modify, and cancel orders|
|Market-data interface|Receive quotes, trades, and order-book information|
|Post-trade interface|Receive execution copies, allocations, and clearing-related information|

These are often separate protocols, sessions, and permission arrangements.

For example, a broker might use FIX for order entry and ITCH for market-data consumption.

## Review Questions

1. How do order-entry, market-data, and post-trade interfaces serve different stages of the trading process?
2. Why does OUCH serve a different purpose from Nasdaq TotalView-ITCH?
3. How does a broker use exchange acknowledgements and execution reports to maintain its own order state?

