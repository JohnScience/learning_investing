# NASDAQ

| Dimension | Nasdaq approach |
|-----------|----------------|
| Trading mechanism | Continuous electronic limit order book; opening and closing crosses |
| Priority rules | Price, then display status, then time |
| Allocation rules | Primarily sequential execution according to the priority ranking |
| Order instructions and attributes | Market, limit, reserve, midpoint peg, minimum quantity, post-only, IOC/FOK and auction-specific orders |
| Price formation | Resting-order price for continuous executions; auction clearing price for opening and closing crosses |

Nasdaq's regular book processing is not simply price-time priority. It uses Price/Display/Time:
1. Better-priced orders first.
2. At the same price, displayed orders receive priority over non-displayed orders.
3. Within the relevant display category, earlier orders receive priority.
Nasdaq also operates opening and closing crosses, where orders are accumulated and matched at a single price.