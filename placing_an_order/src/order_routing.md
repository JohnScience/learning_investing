# Order Routing

Once the review and validation process is complete, the broker determines how and where the order should be executed.

This process is called **order routing**. Brokers may use automated Smart Order Routing (SOR) systems, manual routing by trading desks, or a combination of both.

## Smart Order Routing (SOR)

Smart Order Routing (SOR) systems automatically evaluate available execution venues and determine where to send an order to achieve the most advantageous execution terms.

Depending on the broker's routing strategy, the system may consider:

- **Price:** Which venue offers the most advantageous execution price?
- **Liquidity:** How many shares are available, including displayed and hidden liquidity?
- **Execution probability:** How likely is the order to be filled?
- **Speed and latency:** How quickly can the order reach the venue and execute?
- **Transaction costs:** What are the applicable trading fees, rebates, and other execution costs?
- **Market impact:** Could executing the order affect the market price?
- **Market protection:** Are there protected quotations or other regulatory requirements that constrain routing?
- **Order-book rules:** Does a venue offer particular priority or execution characteristics?
- **Venue availability:** Is the venue currently accepting orders, and what trading mechanisms are available?

The routing decision is not necessarily a simple search for the lowest ask or highest bid. It considers the overall execution quality reasonably available under the circumstances.

## Execution destinations

A broker can route an order to several types of execution destinations:

### 1. Exchanges

Regulated marketplaces that operate electronic or hybrid order books and matching engines.

Examples include:
- NYSE and Nasdaq in the United States.
- TSX and Cboe Canada in Canada.

### 2. Alternative Trading Systems (ATSs)

Trading systems that bring together buyers and sellers outside traditional stock exchanges.

Examples include:
- Dark pools.
- Broker crossing networks.
- Other alternative electronic trading systems.

Some ATSs operate non-displayed order books, allowing participants to interact without publicly displaying their orders before execution.

### 3. Wholesalers and other broker-dealers

A broker may send retail customer orders to a wholesale market maker or another broker-dealer for handling or execution.

A wholesaler may:
- Execute the order against its own inventory (internalization).
- Match it against other available order flow.
- Route it to another execution venue.

Some wholesalers compensate brokers for receiving their order flow. This arrangement is known as **Payment for Order Flow (PFOF)** and is particularly relevant to the US retail market.

### 4. Internal execution systems

A broker or dealer may execute an order internally rather than sending it directly to an external marketplace.

For example, it may match a customer's buy order against another customer's sell order or execute against its own inventory.

This is known as **internalization**.

## Order splitting and multi-venue routing

Smart Order Routing systems may split an order across multiple execution venues to access available liquidity.

For example, consider a buy order for 500 shares:

| Venue | Available quantity | Execution price |
|-------|-------------------:|----------------:|
| Exchange A | 100 | $10.05 |
| Exchange B | 200 | $10.04 |
| ATS C | 200 | $10.06 |

The router could distribute the order across these venues, potentially obtaining better overall execution than sending the entire order to a single destination.

Routing can happen simultaneously or sequentially. For example, a router may first attempt to execute against the best displayed liquidity, then continue routing any remaining quantity to other venues.

Orders may also be cancelled, repriced, or rerouted depending on their instructions and the prevailing market conditions.

## Best Execution

Brokers generally have obligations to pursue the most advantageous execution terms reasonably available for their clients.

The relevant factors can include:
- Execution price.
- Speed of execution.
- Certainty of execution.
- Overall transaction cost.
- Order size and available liquidity.
- Market impact.

The specific regulatory requirements differ between jurisdictions. In the United States, relevant requirements include Regulation NMS. In Canada, relevant requirements include CIRO's best-execution rules and the Order Protection Rule.

The objective is not necessarily to obtain the best displayed price at any cost, but to pursue the best overall execution outcome while complying with applicable requirements.

## Routing strategies

There are several broad routing strategies:

| Strategy | Description |
|---------|-------------|
| Direct routing | Send an order to a specified venue. |
| Smart routing | Automatically select execution venues based on routing criteria. |
| Sequential routing | Try one venue, then route remaining quantity to another. |
| Parallel routing | Send orders to multiple venues concurrently. |
| Sweep routing | Attempt to consume available liquidity across multiple price levels or venues. |
| Passive routing | Place an order to provide liquidity rather than immediately consume it. |
| Dark routing | Seek execution against non-displayed liquidity. |

These are not mutually exclusive categories. An SOR can combine several of them.

For example, a router might initially sweep displayed liquidity across protected exchanges, then place the remaining quantity passively on an ATS.

## Review Questions

1. How do liquidity and execution probability differ as routing considerations?
2. Why might the lowest displayed ask not be the best destination for an entire order?
3. How do split-routing and order instructions interact in a multi-venue execution strategy?
4. Why does best execution consider outcomes beyond the immediate execution price?

