# How Brokers Communicate with Exchanges

Brokers communicate with exchanges through dedicated electronic trading interfaces, commonly called exchange gateways. These interfaces allow brokers to submit orders, modify or cancel them, receive execution reports, and synchronize order state.

A broker generally does not implement its own order-matching engine when routing orders to an exchange. Instead, it relies on the exchange's matching engine to pair buy and sell orders based on price and time priority. This ensures a fair and transparent trading process, where orders are executed according to established market rules.

The broker connects to the exchange's trading infrastructure using protocols and connectivity arrangements approved by that exchange.

## FIX protocol

One common protocol is the FIX (Financial Information eXchange) protocol, which standardizes the electronic communication of trade-related messages between brokers and exchanges. It's widely adopted across global financial markets for its reliability and interoperability.

 Nasdaq: OUCH and ITCH

Nasdaq, for example, provides OUCH (Order Update and Cancellation Handling) and ITCH (Integrated Tape for CHicago) protocols as part of its electronic trading infrastructure. These protocols enable brokers to efficiently submit, modify, and cancel orders, as well as receive real-time market data and execution reports.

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

