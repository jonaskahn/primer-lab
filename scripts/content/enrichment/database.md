## Key points

- SQL stores structured, relational data in tables.
- ACID transactions make related changes atomic, consistent, isolated and durable.
- Replication scales reads but adds lag and failover work.
- Federation splits by function; sharding splits data within a function.
- NoSQL covers non-relational models, with application-managed joins and often no true ACID transactions.

## What it is

A database is the durable store for application data. Relational databases organize records in tables and use transactions. NoSQL covers key-value, document, wide-column and graph stores, often with flexible schemas, application-managed joins and eventual consistency.

## How it works

SQL tuning starts with benchmarks and profiles, then improves schema, indexes and queries. Master-slave replication sends writes to one primary and copies them to read replicas. Federation separates functions such as users, forums and products into different databases. Sharding distributes one dataset, such as users, across databases. Denormalization keeps redundant copies to avoid expensive joins. Choose SQL for structured data, relationships and transactions; choose NoSQL for flexible or non-relational data and very data-intensive workloads.

## The picture

The database diagrams show master-slave replication, active-active masters, federation and sharding as different ways to distribute data.

## Why it exists

A database protects durable state and gives applications a consistent way to read and update it. SQL transactions keep related changes correct. Replication, federation and sharding spread load as one database becomes a bottleneck. NoSQL offers data models suited to simpler access patterns and large volumes. Each scaling step adds hardware, complexity or consistency trade-offs.

## When to use it

Use SQL for structured records, strict schemas, complex joins and transactions. Consider NoSQL for semi-structured data, flexible schemas, non-relational records, large datasets or high input/output throughput. Add replicas when reads dominate; federation when functions can separate; sharding when one dataset outgrows a single database. Denormalize only when measured read costs justify slower, duplicated writes.

## A real example

Pastebin stores paste metadata in SQL and the text in an object store. Twitter keeps user tweets in SQL but uses a memory cache for follower timelines. Its separate user and tweet stores show why one product may need more than one data model.

## Read more

- The System Design Primer, Database
- The System Design Primer, Pastebin solution
- The System Design Primer, Twitter timeline and search
