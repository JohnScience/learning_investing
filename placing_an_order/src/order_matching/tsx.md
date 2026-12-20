# TSX (Canada)

| Dimension | TSX approach |
|-----------|--------------|
| Trading mechanism | Continuous central limit order book; opening and closing auctions |
| Priority rules | Price, broker, long-life status, then time |
| Allocation rules | Sequential allocation according to the priority hierarchy |
| Order instructions and attributes | Market, limit, stop, iceberg, MOO, MOC, IOC, FOK, GTC, GTD, anonymous and long-life orders |
| Price formation | Resting-order price during continuous trading; calculated auction price during opening and closing auctions |

TSX has a notable feature called broker preferencing.

Suppose three orders are resting at the same price:

| Order | Broker | Quantity | Arrival |
|-------|--------|----------|---------|
| A | Broker X | 100 | First |
| B | Broker Y | 200 | Second |
| C | Broker X | 300 | Third |

An incoming order from Broker X can match with C before B, even though C arrived later. This is because broker preference takes precedence over ordinary time priority in the applicable circumstances.

TSX also supports Long Life orders, which receive a priority benefit for committing liquidity to the book for a minimum resting period. The resulting hierarchy is Price/Broker/Long Life/Time.

## Review Questions

1. How does broker preferencing change the normal priority expected from a later-arriving order?
2. Why does Long Life status appear before time in the TSX hierarchy?
3. How do auction prices differ from continuous executions in the TSX book?