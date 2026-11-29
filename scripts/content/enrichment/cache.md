## Key points

- A cache keeps recent results close to avoid repeated work.
- RAM is fast but limited, so eviction and freshness matter.
- Cache-aside loads data only after a miss.
- Write-through keeps cache data fresh but slows writes.
- Write-behind speeds up writes but risks losing unwritten data.

## What it is

A cache stores copies of data or results that are expensive to fetch or compute again. It may live on the client, in a reverse proxy, at the database or in an application memory store. Its goal is faster reads and less load on servers and databases.

## How it works

With cache-aside, the application checks the cache, loads a miss from the database, fills the cache and returns the value. Write-through sends updates to the cache, which synchronously writes to the database. Write-behind updates the cache and writes to the database asynchronously. Refresh-ahead updates recently used entries before they expire. Eviction policies such as least recently used remove cold entries; a time-to-live limits staleness.

## The picture

The cache-aside diagram shows the app checking the cache, reading the database on a miss, then filling the cache.

## Why it exists

Caching shortens page loads and absorbs hot items and traffic spikes that would otherwise skew database partitions. Object caching can invalidate an object when its underlying data changes. Query-result caching is simple but harder to invalidate when many queries include changed data. Every strategy balances latency, memory and consistency.

## When to use it

Use caching for repeated reads, expensive computations and uneven traffic. Prefer cache-aside when only requested data should occupy memory. Use write-through when fresh reads justify slower writes and possible wasted cache space. Use write-behind only when write speed matters more than possible data loss and extra complexity. Use refresh-ahead only when future access is predictable.

## A real example

The query cache solution parses a search, checks Redis or Memcached, and computes the result on a miss. An LRU list keeps recent queries and evicts the oldest. Twitter uses a memory cache for home timelines and rebuilds inactive users' timelines from SQL.

## Read more

- The System Design Primer, Cache
- The System Design Primer, Query cache solution
- The System Design Primer, Twitter timeline and search
