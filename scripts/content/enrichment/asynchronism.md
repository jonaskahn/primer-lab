## Key points

- Move slow work out of the user's request path.
- Message queues hold jobs for background workers.
- Task queues can schedule tasks, run them and return results.
- Workers can signal completion directly or through notification jobs.
- Bound queues with back pressure when producers outpace workers.

## What it is

Asynchronism lets work continue without keeping the user's request open. A message queue receives, holds and delivers jobs; a task queue runs tasks with their data and can schedule them. Background workers do the expensive work while the application reports status.

## How it works

The application publishes a job and tells the user it is pending or accepted. A worker takes the job, processes it and signals completion. If the queue grows, back pressure limits its size. Once full, the service can reject new work with a busy response, letting clients retry later. Message and task queues decouple the request path from work whose duration varies.

## The picture

The queue diagram shows a queue accepting work immediately while workers process it later; the backpressure scene shows retries when the queue is full.

## Why it exists

Queues shorten request times for expensive operations and let work run at a different rate or time. Periodic aggregation and fan-out are natural background jobs. They also absorb bursts, but only within limits: an unbounded queue can exceed memory and make existing jobs slower. Cheap calculations and real-time interactions may be better served synchronously.

## When to use it

Use a queue for slow, scheduled, bursty or independently scalable work. Use a task queue when jobs need scheduling or computational resources. Keep inexpensive work inline when queue delay and operational complexity outweigh the benefit. Add bounded queues, retry policy and worker capacity when overload is possible.

## A real example

The Mint solution queues transaction extraction, then workers categorize transactions, update monthly spending and notify the user. Pastebin defers non-real-time analytics to MapReduce. Twitter queues follower notifications and separately fans out home timelines.

## Read more

- The System Design Primer, Asynchronism
- The System Design Primer, Mint.com solution
- The System Design Primer, Twitter timeline and search
