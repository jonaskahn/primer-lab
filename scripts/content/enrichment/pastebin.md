## Key points

- Anonymous users submit text and get a random short link.
- SQL maps the short link to the paste path; object storage holds the text.
- The primer assumes ten reads per write, so caching matters.
- SQL read replicas handle misses, with sharding reserved for heavier write loads.

## What it is

Pastebin is a text-sharing service. It gives anonymous users a random link to saved text, supports optional expiration, tracks page views and deletes expired pastes. Accounts, editing, visibility controls and custom links are outside this design.

## How it works

The write API checks SQL for a duplicate short link, then saves the short link, expiration and paste path in the `pastes` table. It stores the text in an object store before returning the link. The read API looks up the path, fetches the text and returns an error if the link is missing. Popular reads use a memory cache; misses use SQL replicas. A scheduled scan finds expired rows.

## The picture

The scaled diagram shows client traffic through DNS, CDN and a load balancer to the web tier. Write and read APIs split toward the SQL master and memory cache, with replicas serving database misses.

## Why it exists

The primer assumes 100 million reads and 10 million writes per month. A cache absorbs popular pastes and uneven traffic, while replicas keep cache misses off the write master. SQL offers indexed lookups and enforced uniqueness. Separating metadata from text avoids putting large text blocks in the relational table. The price is more components and cache invalidation work.

## When to use it

Use this split when text is written once, read often and reached through an opaque key. Prefer it when reads may spike around a few links. A simple SQL-only design may suffice at low load; add caches, replicas and shards only after benchmarking shows the need.

## A real example

The primer treats Bit.ly as a similar problem, except Pastebin stores paste contents instead of the original URL. Monthly hit counts can be computed later with MapReduce over web logs. An index on `created_at` supports expiry cleanup. One proposed generator hashes the IP address and timestamp with MD5, encodes it in base 62 and takes the first seven characters.

## Read more

- The System Design Primer, Pastebin solution
- The System Design Primer, Cache
- The System Design Primer, Relational database management system
