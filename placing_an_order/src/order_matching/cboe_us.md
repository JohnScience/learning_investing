# Cboe US: BZX, BYX, EDGX, EDGA

Cboe operates four distinct US equity exchanges. They have separate order books, participant mixes, and pricing models. Their differences are not limited to matching priority.

## Order Books and Execution

Each exchange maintains its own order book for eligible US securities. Orders interact with liquidity on the selected exchange under that exchange's rules and the order's instructions. Cboe's offerings and fee schedules differ across the four venues; they should not be treated as a single shared book.

For example, EDGX offers Retail Priority for qualifying retail orders. This adds a priority category at the same price instead of relying exclusively on arrival time. Eligibility and priority depend on EDGX rules and the order's attributes.

## Routing Considerations

A broker choosing among Cboe venues may consider available liquidity, execution likelihood, order types, fees, and routing instructions. An order can also be routed to other markets, subject to its instructions and applicable rules.

See the [Consolidated Comparison](consolidated_comparison.md) for a high-level comparison with other venues. The authoritative details are in [Cboe's order types and routing overview](https://www.cboe.com/us/equities/trading/offerings/order_types_and_routing/) and [Retail Priority documentation](https://www.cboe.com/us/equities/trading/offerings/retail_priority/).

## Review Questions

1. Why are BZX, BYX, EDGX, and EDGA not interchangeable despite being operated by Cboe?
2. How can an EDGX Retail Priority overlay change allocation without changing continuous price priority?
3. What trade-offs can affect routing among Cboe's separate exchanges?
