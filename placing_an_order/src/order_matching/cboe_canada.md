# Cboe Canada (Canada)

| Venue | Trading mechanism | Priority and allocation |
|-------|------------------|-----------------------|
| NEO-L | Transparent continuous order book; opening and closing auctions for eligible securities | Priority for NEO Trader orders over Latency Sensitive Trader orders |
| NEO-N | Transparent continuous order book | Size-Time priority, with NEO Trader priority and a speed-bump mechanism |
| NEO-D | Fully hidden continuous order book | Price-Time priority |
| MATCHNow | Dark trading venue with continuous and randomized call-auction functionality | Venue-specific interaction and auction rules |

A few details are worth highlighting:
- NEO-L: Gives priority to designated NEO Trader orders over Latency Sensitive Trader orders.
- NEO-N: Uses Size-Time priority, rewarding larger orders that have rested longer. It also applies a delay to certain active orders.
- NEO-D: Uses conventional price-time priority in a fully hidden order book.
- MATCHNow: Supports randomized call auctions and other mechanisms intended to facilitate interaction between hidden orders.

This is a good example of why classifying an entire exchange under one matching algorithm can be misleading: one operator can run several distinct matching systems.

## Review Questions

1. How do NEO-L, NEO-N, NEO-D, and MATCHNow differ in trading mechanism or priority?
2. Why can a single operator offer several materially different matching models?
3. How do NEO-D's hidden liquidity and MATCHNow's auction mechanisms differ from continuous interaction in a transparent order book?
