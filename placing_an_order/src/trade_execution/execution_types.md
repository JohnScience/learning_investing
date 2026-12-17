# Execution Types

Orders can execute in different ways depending on their instructions and available liquidity.

| Execution type | Description |
|----------------|-------------|
| Immediate execution | An order immediately interacts with available liquidity. |
| Passive execution | An order rests in the order book and waits for another order to interact with it. |
| Partial execution | Only part of the requested quantity is filled. |
| Full execution | The entire requested quantity is filled. |
| Price-improved execution | The order executes at a better price than its displayed or specified reference price. |
| Midpoint execution | Orders execute at the midpoint between the best bid and ask, subject to venue rules. |
| Conditional execution | The order executes only if certain conditions are met, such as a specific price or time. |

An important distinction: aggressive and passive describe how an order interacts with liquidity. They are not separate order-matching algorithms.
