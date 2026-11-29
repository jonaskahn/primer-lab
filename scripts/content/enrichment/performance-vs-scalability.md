## Key points

- Performance describes how well a service handles work.
- Scalability means added resources improve performance in proportion.
- Slow for one user is a performance problem.
- Fast for one user but slow under load is a scalability problem.

## What it is

Performance describes how well a service handles work, such as serving more requests or handling larger datasets. Scalability describes whether adding resources improves performance in proportion to what was added. The distinction is between making the service faster and making it stay fast as demand grows.

## How it works

Start with the service at its current size. If one user's work is slow, investigate that performance problem first. If it is fast alone but slow under heavy load, compare performance before and after adding resources. Also test larger datasets. Scalability requires a proportional gain, not merely more hardware.

## The picture

The comparison shows one bigger server improving performance while adding servers increases service capacity.

## Why it exists

The two labels point to different problems. A single-user delay is a performance issue; a system that only slows under load has a scaling issue. Keeping them separate avoids confusing a faster machine with a design that can handle growth. The useful question is whether performance keeps pace with added resources and work.

## When to use it

Use performance when judging one user's result or a workload at current capacity. Use scalability when planning growth in traffic or dataset size. Name the resources you plan to add and the performance gain you expect.

## A real example

The primer's database section splits forums, users, and products into separate databases through federation. Each database handles less traffic, and writes no longer pass through one central master, so they can run in parallel and increase throughput. This is a scaling technique; its value still depends on a proportional performance gain.

## Read more

- A word on scalability
- Scalability, availability, stability, patterns
- The System Design Primer, Federation
