## Key points

- Mint links financial accounts and imports their transactions.
- Transaction extraction runs in background workers, not inside the request.
- Seller-based rules assign categories, which users can override.
- Monthly spending totals support budget recommendations and notifications.
- The assumed workload is write-heavy and uneven.

## What it is

Mint combines linked financial accounts in one view. It extracts and categorises transactions, totals monthly spending by category and recommends a budget. Users can override a transaction category or budget amount, but category overrides do not automatically reclassify other transactions. Additional logging and analytics are outside this design.

## How it works

The accounts API stores linked-account details in SQL and puts extraction jobs on a queue. A worker pulls transactions from the bank, saves raw logs in object storage and asks the category service to label them. The budget service updates monthly totals and budget notifications. Categorised transactions go to `transactions`; monthly totals go to `monthly_spending`. Budgets start from an income-based template; only user overrides need separate storage.

## The picture

The scaled diagram shows web servers reaching accounts and read APIs. A queue feeds transaction extraction, category, budget and notification services. SQL, replicas, an object store and a memory cache sit below.

## Why it exists

Bank extraction can take too long for an interactive request. A queue lets the user continue while workers handle slow bank calls and a growing backlog. Aggregating monthly totals avoids recalculating the full transaction history for each visit. Caching handles bursts around popular content. SQL supplies indexed lookups and relational structure. The trade-offs are queue delay, backlog pressure, cache invalidation and more services to operate.

## When to use it

Use asynchronous extraction when a request depends on a slow external system or performs substantial processing. Extract on linking, on manual refresh and daily for users active in the past 30 days. Add a memory cache for summaries and recent transactions when reads spike. Consider a warehouse or object store for older transactions if one database cannot handle the write load and retention needs.

## A real example

The primer assumes 30 million financial accounts, five billion transactions per month and ten writes for each read. Its category service maps Exxon to gas and Target to shopping. For unknown sellers, users' manual overrides supply a likely category. Monthly totals can come from SQL aggregation or MapReduce over raw transaction logs.

## Read more

- The System Design Primer, Mint solution
- The System Design Primer, Asynchronism
- The System Design Primer, Cache
