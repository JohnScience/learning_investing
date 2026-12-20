# Partial fills and multiple executions

A single order can generate multiple executions or fills.

For example:

```
Order #12345
  Requested: BUY 500 shares

  Execution #001: 100 shares @ $10.04
  Execution #002: 200 shares @ $10.05
  Execution #003: 100 shares @ $10.05

  Total executed: 400 shares
  Remaining: 100 shares
```

This is especially important when an SOR distributes an order across multiple venues.

The broker must consolidate the resulting executions into one customer-facing order status.

## Review Questions

1. Why might one order create several execution records rather than one?
2. How do fill quantities and the remaining quantity remain related across executions?
3. What risks arise if a broker does not consolidate executions consistently?