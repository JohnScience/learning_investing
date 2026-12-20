# Limit Order vs Market Order (Buy)

| Property | Market Buy Order | Limit Buy Order |
|---|---|---|
| Fill price | Executes against the best available asking prices; the final average price may vary with liquidity and order-book depth. | Executes at the limit price or lower (better). |
| Fill time | Usually immediate, provided sufficient liquidity is available. | May remain partially filled or completely unfilled. |
| Price protection | No explicit maximum execution price. | Explicit maximum execution price. |
| Execution-price risk | May execute at substantially higher prices than expected (slippage). | Maximum purchase price is controlled by the limit price. |
| Execution risk | May experience partial fills or fail to execute if liquidity is insufficient or the market is unavailable. | May remain unfilled if the market never reaches the limit price or insufficient liquidity is available. |
| Adverse selection | Exposed to unfavorable price movements during execution. | May be filled precisely when the market is moving against the buyer. |
| Unattended order risk | Generally negligible after execution, assuming a completed order. | A resting order may become stale as market conditions change, potentially resulting in an undesirable execution later. |
| When to use | When immediacy of execution is more important than control over the execution price. | When price control is more important than execution certainty, and the trader is willing to wait for a suitable price. For example, when the intended entry price is above the current price but close enough for fluctuation to reach the limit price and trigger a fill, allowing the order to be executed at least partially |
