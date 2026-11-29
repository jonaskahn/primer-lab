## Key points

- Latency is the time for one action or result.
- Throughput is the number completed per unit of time.
- Aim for maximal throughput with acceptable latency.
- Fast for one user does not prove the service handles heavy load.

## What it is

Latency is the time to perform an action or produce a result. Throughput is the number of those actions or results per unit of time. They measure different things: the wait for one result and the rate of completed work. The primer's goal is maximal throughput with acceptable latency.

## How it works

For one action, measure the time from its start to its result. For a set of actions, count how many finish in a chosen interval. Keep the work and interval clear when comparing throughput. Judge the result alongside latency, because the primer's goal is maximal throughput with acceptable latency, not throughput alone.

## Why it exists

Latency answers, "How long does one action take?" Throughput answers, "How many actions finish?" Optimizing capacity alone can leave users waiting; making one request fast does not prove the service handles a crowd. The primer therefore treats acceptable latency as a constraint on throughput.

## When to use it

Use latency when a user waits for an action or result. Use throughput when planning how much work must finish per unit of time. State both when discussing performance, especially when a single request is fast but heavy load slows the system.

## A real example

The primer's message queue example makes the trade-off concrete. If an operation is too slow to run inline, the queue holds work for later. But a queue that grows too large can cause cache misses and disk reads, slowing performance. Back pressure limits the queue to preserve throughput and good response times.

## Read more

- Understanding latency vs throughput, Cadence
- The System Design Primer, Message queues
