# Consolidated comparison

| Exchange / venue | Trading mechanism | Priority rules | Allocation rules | Price formation |
|-----------------|-----------------|----------------|-----------------|----------------|
| [NYSE](nyse.md) | Continuous + auctions | Price + parity-specific priority | Parity | Resting price + auction price |
| [Nasdaq](nasdaq.md) | Continuous + crosses | Price / Display / Time | Sequential | Resting price + cross price |
| [NYSE Arca](nyse_arca.md) | Continuous + auctions | Price / Time | FIFO | Resting price + auction price |
| [Cboe EDGX](cboe_us.md) | Continuous + auctions | Price / Time + Retail Priority overlay | Sequential with retail priority | Resting price + auction price |
| [IEX](iex.md) | Continuous | Price / Time-oriented | Primarily sequential | Resting price |
| [TSX](tsx.md) | Continuous + auctions | Price / Broker / Long Life / Time | Sequential by priority hierarchy | Resting price + auction price |
| [TSXV](tsxv.md) | Continuous + auctions | Price / Broker / Long Life / Time | Sequential by priority hierarchy | Resting price + auction price |
| [Cboe NEO-L](cboe_canada.md) | Continuous + auctions | Participant-category priority | Venue-specific | Resting price + auction price |
| [Cboe NEO-N](cboe_canada.md) | Continuous | Size / Time, with participant priority | Size-Time | Resting price |
| [Cboe NEO-D](cboe_canada.md) | Continuous, hidden | Price / Time | Sequential | Resting or pegged-price execution |
| [Cboe MATCHNow](cboe_canada.md) | Dark continuous + randomized call auctions | Venue-specific | Venue-specific | Reference-price and auction mechanisms |
| [CSE](cse.md) | Continuous, lit and dark | Price / Firm / Time | Sequential | Resting price |
| [CSE2](cse.md) | Continuous, lit and dark | Price / Time | Sequential | Resting price |

## Notes

### Price-Time is common, but not universal

Many electronic equity order books use price-time priority as their baseline:
- Nasdaq (with display priority added).
- NYSE Arca.
- Cboe NEO-D.
- CSE2.
- Many Cboe US book configurations.
This is the familiar model where better prices take precedence and earlier orders at the same price execute first.

### US exchanges have some distinctive allocation models

The NYSE parity model is an important alternative to strict FIFO.

Cboe EDGX's Retail Priority is another example of an exchange introducing an additional priority tier for a specific category of orders.

These are examples of priority overlays: the underlying price priority remains, but additional rules determine precedence at the same price.

### Canadian exchanges have distinctive broker priority

TSX and TSXV's Price/Broker/Long Life/Time hierarchy is particularly important.

It demonstrates that execution priority does not necessarily depend only on the order's price and arrival timestamp. The identity of the broker and order attributes can also matter.

### Auctions introduce a different price-formation process

Consider TSX's opening auction.

During pre-open, the exchange calculates a Calculated Opening Price (COP). Its criteria include:
1. The price at which the greatest number of shares can execute.
2. If multiple prices qualify, the price producing the smallest imbalance.
3. If there is still a tie, the price closest to the previous closing price.
The resulting price is used to execute eligible orders at the opening. 
Market on Open+1

This differs from continuous matching, where an incoming marketable order generally executes against resting orders at their prices.

## Review Questions

1. How do priority, allocation, and price formation represent different design choices?
2. Why does an exchange-specific table provide more context than calling a venue “price-time”?
3. How can auctions and continuous trading coexist within the same exchange?
