## Key points

- A hash map stores integer keys and values in a fixed set of buckets.
- A hash function maps each key to one bucket.
- Each bucket is a list, so colliding keys can share it.
- Lookup compares keys inside that bucket instead of searching every bucket.

## What it is

A hash map stores key-value pairs and retrieves a value by its key. The primer's teaching version uses integer keys, a fixed bucket count and separate chaining. Its assumptions keep the example small: valid inputs, data that fits in memory and no load-factor handling.

## How it works

`set` computes `key % size`, scans that bucket and updates a matching key or appends a new item. `get` returns the matching value; `remove` deletes the matching item. Both raise `KeyError` when the key is absent. Keys 7 and 12 collide in a five-bucket table, so the list keeps both and key comparison finds the right one.

## The picture

The class diagram shows a hash table holding buckets, with each bucket chaining colliding items.

## Why it exists

Hashing narrows a search to one bucket instead of the whole table. Chaining lets collisions coexist without losing entries. The trade-off is storage for buckets, items and lists; a long bucket needs more key comparisons. The fixed teaching size avoids resizing logic but does not add capacity as entries grow.

## When to use it

Use this model when exact-key lookup matters and integer keys with fixed capacity are acceptable. Choose another structure when keys need ordering, range queries or automatic growth; those needs are outside this version's assumptions.

## A real example

The primer's query-cache design uses a dictionary to map each parsed query to a cached node. It plays the same key-to-value role: the query finds its stored results without scanning every cached query.

## Read more

- The System Design Primer, Object-oriented design: hash map
- The System Design Primer, Query cache solution
