## Key points

- Consistency patterns define when writes become visible across copies.
- Weak consistency gives no guarantee that a read sees a write.
- Eventual consistency promises later visibility through asynchronous replication.
- Strong consistency promises visibility through synchronous replication.

## What it is

Consistency patterns describe how copies of the same data stay in sync and what a client can expect after a write. They range from best effort to a guarantee that later reads see the write. The eventual and strong patterns use asynchronous and synchronous replication respectively.

## How it works

With weak consistency, a read may or may not return the new value. With eventual consistency, replicas update asynchronously and a later read will see the write. With strong consistency, replicas update synchronously and reads after the write see it. Each pattern makes a different freshness promise.

## The picture

The replica diagram shows the primary holding a new value while one replica can still return the old value.

## Why it exists

Copies create a chance that one holds older data. These patterns tell clients whether a read may be stale, will catch up later, or must see the write. A weaker promise avoids waiting for every copy; a stronger promise requires synchronous replication and suits transactions.

## When to use it

Use weak consistency for real-time workloads such as VoIP, video chat, or multiplayer games. Use eventual consistency when high availability matters and temporary staleness is acceptable, as with DNS or email. Use strong consistency for file systems, relational databases, and transactions.

## A real example

The primer's phone-call example shows weak consistency. After a few seconds without reception, reconnecting does not replay what was said during the loss. DNS and email show eventual consistency: updates arrive later. File systems and relational databases show strong consistency, where a completed write is visible to later reads.

## Read more

- Transactions across data centers
