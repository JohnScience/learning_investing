# IEX — Investors Exchange

| Dimension | IEX approach |
|-----------|--------------|
| Trading mechanism | Continuous electronic trading |
| Priority rules | Price-time-oriented order-book priority |
| Allocation rules | Primarily sequential allocation |
| Order instructions and attributes | Market, limit, pegged and Discretionary Limit (D-Limit) orders |
| Price formation | Generally resting-order price, with price-improvement and midpoint functionality |

IEX is notable for its D-Limit order. It can automatically reprice when IEX's signal indicates that a quote is at risk of becoming stale. This is an example of an order instruction interacting with the matching process, rather than a different allocation algorithm.