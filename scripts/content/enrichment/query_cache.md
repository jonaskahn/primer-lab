## Key points

- Cache search results under the parsed query.
- A hit returns saved results; a miss searches and then fills the cache.
- A hash table finds entries while a linked list tracks recency.
- Refresh entries when pages or result rankings change.

## What it is

A query cache saves the results of earlier search requests in memory. The next request with the same parsed query can reuse those results instead of calling the reverse index and document services again. The cache is bounded, so it cannot keep every query forever.

## How it works

The query API removes markup, splits text into terms, handles typos, normalizes capitalization and converts the query to boolean operations. A hash table then finds entries in the bounded cache. On a hit, the cache moves the entry to the front of its recency list and returns the results. On a miss, the reverse index service finds and ranks documents, and the document service returns titles and snippets for caching. New entries go at the front; a full cache removes the tail. A time to live limits how long results stay stale.

## The picture

The core read-path diagram shows the query API checking the query cache before a miss reaches the database.

## Why it exists

Search traffic is uneven and the cache has limited memory. Serving popular queries from RAM lowers read latency and avoids overloading the search services. Least recently used eviction keeps recently used results while dropping older ones. This trades some stale-result risk and update complexity for faster repeated searches.

## When to use it

Use this pattern when many searches repeat and recomputing results is expensive. It fits a read-heavy search service with more queries than the cache can hold. Set an expiry policy when documents are added, removed or reranked, because those changes can make saved results stale.

## A real example

The primer assumes 10 billion searches per month and sizes each query at 50 bytes, each title at 20 bytes and each snippet at 200 bytes. If every search were unique and stored, the 270 bytes per entry would total 2.7 TB. A bounded LRU cache keeps only a subset, making room by evicting the least recently used entry.

## Read more

- The System Design Primer, Query cache solution
- The System Design Primer, Application caching
- The System Design Primer, Cache-aside
- The System Design Primer, Object-oriented design: least recently used cache
