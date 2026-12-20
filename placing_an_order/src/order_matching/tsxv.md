# TSXV (Canada)

| Dimension | TSXV approach |
|-----------|--------------|
| Trading mechanism | Continuous central limit order book; opening and closing auctions |
| Priority rules | Price, broker, long-life status, then time |
| Allocation rules | Sequential allocation according to the priority hierarchy |
| Order instructions and attributes | Similar core functionality to TSX, including market, limit, stop, iceberg, IOC, FOK, and duration orders |
| Price formation | Resting-order price during continuous trading; calculated auction price during opening and closing auctions |

TSXV uses essentially the same core matching-priority model as TSX.

## Review Questions

1. How does TSXV's matching hierarchy compare with a conventional price-time model?
2. Which priority factors does TSXV share with TSX, and which are not mentioned as different on this page?
3. Why should broker and long-life priorities be considered together when assessing an execution?