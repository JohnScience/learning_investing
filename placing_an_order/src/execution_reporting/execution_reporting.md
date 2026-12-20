# Execution Reporting

Execution reporting is the process of communicating order lifecycle events and execution details between trading participants, such as exchanges, execution intermediaries, brokers, and their clients.

It typically involves two stages:

1. **Venue-to-broker reporting:** The executing venue or intermediary sends execution reports to the broker, communicating order events and individual fills.
2. **Broker-to-client reporting:** The broker processes and consolidates these reports, updating the order status and communicating execution details to the client.

In electronic trading, execution reports are commonly exchanged between trading systems using the FIX (Financial Information eXchange) protocol. FIX provides a standardized message format for communicating order acknowledgements, executions, cancellations, rejections, and other order lifecycle events.

### Execution Report Events

An execution report can communicate events such as:

- Order accepted or acknowledged.
- Order rejected.
- Order partially filled.
- Order completely filled.
- Order cancellation acknowledged.
- Order modification or replacement acknowledged.
- Execution corrected or cancelled.

### Example Execution Report

A simplified execution report might look like:

```text
Execution Report
----------------
Order ID:        12345
Execution ID:    00001
Symbol:          XYZ
Side:            BUY
Last Quantity:   100
Last Price:      10.04
Cum Quantity:    100
Leaves Quantity: 400
Order Status:    PARTIALLY_FILLED
```

The report describes an individual fill of 100 shares. The original order has 400 shares remaining unfilled.

### Understanding Execution Quantities

Three important fields describe the relationship between an individual execution and the overall order:

- **Last Quantity (`LastQty`):** Quantity filled by this particular execution.
- **Cumulative Quantity (`CumQty`):** Total quantity filled across all executions for this order.
- **Leaves Quantity (`LeavesQty`):** Quantity remaining to be filled.

For example, consider a buy order for 500 shares that gets filled through three separate executions:

| Execution | Last Quantity | Cumulative Quantity | Leaves Quantity |
|---|---:|---:|---:|
| First | 100 | 100 | 400 |
| Second | 200 | 300 | 200 |
| Third | 200 | 500 | 0 |

Each execution report communicates the latest fill while also providing the cumulative state of the order.

### Execution Type vs. Order Status

FIX distinguishes between the event being reported and the resulting order status:

- **Execution Type (`ExecType`, tag 150):** Identifies the event that triggered the report, such as a new order acknowledgement, trade execution, or rejection.
- **Order Status (`OrdStatus`, tag 39):** Describes the current state of the order, such as New, Partially Filled, or Filled.

For example, a report can have an execution type of `Trade` while the order status is `Partially Filled`.

These distinctions are particularly useful when studying FIX-based trading systems and implementing order management systems (OMS).

## Review Questions

1. How do venue-to-broker and broker-to-client reporting reflect different responsibilities?
2. How do `LastQty`, `CumQty`, and `LeavesQty` describe one event and the overall order together?
3. Why can an execution report have `Trade` as its execution type while the order is only partially filled?
