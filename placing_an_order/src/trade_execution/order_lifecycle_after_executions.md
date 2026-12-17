# Order lifecycle after executions

Execution does not necessarily terminate an order.

Depending on the order instructions, it may:
- Remain active with an unfilled quantity.
- Be cancelled automatically.
- Expire at the end of the trading session.
- Be replaced with modified parameters.
- Be completely filled and closed.

| Time-in-force | Behavior after partial execution |
|--------------|--------------------------------|
| GTC | Remaining quantity stays active until filled, cancelled, or expired under applicable rules. |
| Day | Remaining quantity generally expires at the end of the trading session. |
| IOC | Remaining quantity is cancelled immediately. |
| FOK | Requires the entire quantity to execute immediately; otherwise the order is cancelled without a partial fill. |
| GTD | Remaining quantity stays active until the specified date, unless filled or cancelled earlier. |