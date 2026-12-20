# The Big Picture View

What happens when you click a button to place a buy or sell order?

1. **Order Submission**: Your order is sent to your broker's trading system.
2. **Order Validation**: The broker checks your order for correctness, ensuring it meets regulatory and internal requirements.
3. **Order Routing**: Broker selects execution venues and sends the order, potentially splitting it across multiple destinations.
4. **Order Matching**: Each venue applies its matching mechanism, priority rules, allocation rules, and price-formation rules.
5. **Trade Execution**: Compatible orders generate executions (fills), establishing transaction prices and quantities. Partial executions are possible.
6. **Execution Reporting**: Execution reports are sent to the broker, which updates the order status and consolidates fills.
7. **Clearing**: The resulting trade obligations are calculated and prepared for settlement.
8. **Settlement**: Securities and cash are delivered through the relevant settlement infrastructure. For most Canadian and US equities, settlement normally occurs on T+1 (one business day after the trade date).

## Review Questions

1. How does the post-trade lifecycle differ between clearing and settlement?
2. Why can an executed trade remain unsettled even after the broker reports the execution?
3. What role does the clearing stage play between matching and settlement?
