# Execution Identifiers

Execution identifiers are important because one order can produce multiple executions, and each execution needs to be individually identifiable.

In FIX-based trading systems, the most relevant identifiers are `ExecID`, `ClOrdID`, `OrderID`, and `ExecRefID`.

| Identifier | FIX tag | Purpose |
|------------|---------|---------|
| ExecID | 17 | Identifies an individual execution report event. |
| ClOrdID | 11 | Identifies an order using the client's identifier. |
| OrderID | 37 | Identifies the order assigned by the executing broker or venue. |
| ExecRefID | 19 | References a previously reported execution when correcting or cancelling it. |
| OrigClOrdID | 41 | References the previous client order ID when replacing an order. |

An important distinction: `ExecID` identifies a report event, not necessarily the original order or the entire lifecycle of that order.

## Example: One order, multiple executions

Suppose a client submits an order to buy 500 shares of XYZ.

The broker assigns a client order ID, and the executing venue assigns its own order ID.

The order is then filled through three executions:

| Execution | ClOrdID | OrderID | ExecID | LastQty | CumQty |
|----------|---------|---------|--------|---------|--------|
| 1 | C123 | E456 | X001 | 100 | 100 |
| 2 | C123 | E456 | X002 | 200 | 300 |
| 3 | C123 | E456 | X003 | 200 | 500 |

Notice:
- `ClOrdID` remains the same because all executions belong to the same client order.
- `OrderID` remains the same because they belong to the same venue-side order.
- `ExecID` changes because each execution is a distinct event.

This lets the broker associate individual fills with the original order.

`ClOrdID` and `OrderID` are assigned by different parties:

- `ClOrdID` (tag 11): Assigned by the client submitting the order (typically the broker's client-facing trading system or an upstream trading system).
- `OrderID` (tag 37): Assigned by the broker or executing venue that accepts and manages the order.

Example:

A retail investor submits an order through a brokerage application:

| Stage | Identifier | Assigned by | Example |
|-------|------------|-------------|---------|
| Order submission | ClOrdID | Broker's client-side system | C123 |
| Order acceptance | OrderID | Executing venue | E456 |
| Individual execution | ExecID | Executing venue | X001 |

The broker forwards the order to the venue, preserving the client order identifier and receiving the venue's order identifier in the acknowledgement.

Important nuance: In a multi-intermediary routing chain, different systems may assign their own order identifiers. A broker may maintain an internal order ID, a client order ID, and one or more venue-specific order IDs to correlate the order across systems.

## Review Questions

1. Why does `ExecID` change while `ClOrdID` and `OrderID` remain stable across fills?
2. How does `ExecRefID` support corrections and cancellations without replacing the original event history?
3. Which identifier relationships are useful in a multi-intermediary routing chain?