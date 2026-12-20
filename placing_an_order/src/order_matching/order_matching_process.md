# Order matching process

Different stock exchanges do not necessarily use the same order-matching algorithm. Although most modern exchanges maintain electronic order books, they can differ in how they prioritize orders, match buyers and sellers, allocate liquidity, and handle competing orders.

The most important distinction is between:
    
| Aspect | Description | Rule |
|--------|-------------|------|
| Price priority | Which price gets execution priority? | Priority rule |
| Time priority | Which order at the same price gets priority? | Priority rule |
| Allocation rules | How is available liquidity distributed among competing orders? | Allocation rule |
| Trading mechanism | Are orders matched continuously or periodically? | Trading mechanism |
| Order types | What conditions and execution instructions does the matching engine support? | Order semantics |

These distinctions can be organized into four complementary dimensions:

Dimension | Description | Examples |
--------------------|-------------|---------|
Trading mechanism | How and when orders are matched | Continuous Double Auction, Call auction (including Periodic auctions) |
Priority rules | How the system determines which eligible orders have precedence | Price priority, Time priority, Display priority, Participant/Broker priority, Size-based priority |
Allocation rules | How execution quantity/liquidity is distributed among competing orders | FIFO/Sequential allocation, Pro-Rata allocation, Time-Pro-Rata allocation, Parity-based allocation |
Order instructions and attributes | What conditions and execution instructions the matching engine supports | Price instructions: Market, Limit; Trigger instructions: Stop; Time-in-force instructions: GTC, IOC, FOK, Day; Display instructions: Hidden, Iceberg; Execution instructions: All-or-None, Minimum Quantity |

One can also consider the 5th dimension, **Price formation rules**, which describe how the market determines the transaction price based on the available orders and market conditions. Examples include: Continuous price discovery, Call auction price determination, Reference price mechanisms.

The table above is a taxonomy of the components and rules of an order-matching system, rather than a list of mutually exclusive matching algorithms.

## Review Questions

1. How do trading mechanism, priority, allocation, and price formation describe different aspects of matching?
2. Why can two exchanges use price priority but still produce different allocations?
3. How do order instructions alter the way an order participates in matching?
