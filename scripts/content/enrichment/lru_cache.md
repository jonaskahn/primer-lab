## Key points

- An LRU cache keeps recently used query results and discards the least recently used.
- A hash table finds an entry; a linked list records recency.
- A cache hit moves its entry to the front.
- A new entry at capacity evicts the entry at the tail.

## What it is

An LRU cache is a bounded store for the results of web queries. Each key maps to a cached result, and the entry order tracks how recently it was used. The primer assumes valid inputs and memory large enough for the cache.

## How it works

A hash table maps a query to its node. A doubly linked list puts the newest or most recently accessed entry at the head and the oldest at the tail. `get` moves a hit to the front and returns its results. `set` updates an existing result and its position. For a new key at capacity, it removes the tail from both structures, then adds the new node at the front. A miss returns `None`.

## The picture

The class diagram shows the LRU cache linking its hash map and doubly linked list to track recency.

## Why it exists

Limited memory cannot hold every query result. Recency keeps hot queries and makes the next eviction direct. The trade-off is memory for nodes and links, plus consistency work: results can go stale when pages change, appear, disappear or change rank. A time-to-live limit can force refresh.

## When to use it

Use LRU when requests repeat, memory is limited and recent use predicts future use. The primer applies it to popular search queries. LRU decides which entries stay, not whether their content is still fresh, so it needs a separate update policy.

## A real example

The primer's Query API parses a search and checks its memory cache. A hit returns the cached results and refreshes their position. A miss asks the reverse index service for ranked matches, gets titles and snippets from the document service, then caches the result at the front.

## Read more

- The System Design Primer, Object-oriented design: LRU cache
- The System Design Primer, Query cache solution
- The System Design Primer, Cache
