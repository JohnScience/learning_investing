# NYSE
| Dimension | NYSE approach |
|-----------|---------------|
| Trading mechanism | Continuous electronic trading, supported by a physical trading floor; opening, closing, and other auctions |
| Priority rules | Price priority, followed by NYSE-specific priority and parity rules |
| Allocation rules | Parity allocation: eligible participants at the same price can share executions rather than relying exclusively on FIFO |
| Order instructions and attributes | Market, limit, reserve/hidden interest, MOO, LOO, MOC, LOC, and other auction-specific instructions |
| Price formation | Continuous executions generally occur at the resting order's price; auctions determine a single auction price |

NYSE's parity model is particularly interesting. Eligible participants can include floor brokers, designated market makers (DMMs), and electronic book orders. A displayed order that establishes a new best bid or offer can receive setter priority before the remaining parity allocation.

Important distinction: NYSE parity is not ordinary pro-rata allocation. It uses an exchange-specific participant allocation mechanism.

## Review Questions

1. How does NYSE parity differ from strict FIFO allocation?
2. Why can eligible participants at the same price receive different execution outcomes?
3. How does setter priority interact with the subsequent parity allocation?