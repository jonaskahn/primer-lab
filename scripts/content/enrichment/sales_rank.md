## Key points

- Calculate the past week's best sellers separately for each category.
- Treat a product in two categories as two category-product totals.
- MapReduce sums quantities, then sorts products within each category, but the sample code orders totals from lowest to highest.
- Serve precomputed ranks from SQL and cache popular results.

## What it is

Sales ranking turns raw transactions into an ordered list of popular products for each category. "Popular" here means the quantity sold during the past week. The read path returns a finished list rather than calculating it for every visitor.

## How it works

Store sales logs in an object store. A MapReduce job keeps transactions from the past week and emits each category-product pair with its quantity. The reducer sums each pair. A second step sorts by category and quantity, from lowest to highest, grouping products into per-category rankings. The job writes those rankings to a sales_rank SQL table. The read API serves the table, and a memory cache handles popular results and traffic spikes.

## The picture

The core pipeline diagram shows sale events reaching a counter and product database; a ranking job then updates the cache for users.

## Why it exists

Calculating ranks over billions of transactions on every read would be wasteful, especially with far more reads than writes. Batch processing separates the expensive calculation from the interactive request. Precomputed tables and caches trade some freshness for fast, repeatable answers; the exercise accepts hourly updates.

## When to use it

Use this design when popularity can be computed from event data on a schedule and users mostly read the result. It suits categories with uneven demand and products that belong to more than one category. Choose a shorter update interval for products that need fresher ranks.

## A real example

In the primer's sample logs, product1 sells two units in category1 and three in category2 after summing two entries; product3 sells seven in category2. The job sums each category-product pair separately, then sorts category2 with product1 before product3 in the exercise's ascending output. That output is not a best-seller-first ranking.

## Read more

- The System Design Primer, Sales rank solution
- The System Design Primer, Cache
- The System Design Primer, SQL tuning
- The System Design Primer, Asynchronism
