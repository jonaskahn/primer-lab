## Key points

- Learn common principles, what they do, and their pros and cons.
- Start broad: review scaling before exploring detailed components.
- Compare performance with scalability, latency with throughput, and availability with consistency.
- Then study DNS, CDNs, load balancers, and other building blocks.
- Treat every design choice as a trade-off.

## What it is

This is the primer's starting path for learning system design. It begins with common scaling principles rather than one large architecture. The goal is to understand what each technique does, where it helps, and what it costs.

## How it works

The path starts with a scalability lecture and article. The lecture covers vertical and horizontal scaling, caching, load balancing, database replication, and database partitioning. The article groups its examples around clones, databases, caches, and asynchronism.

Next come the high-level trade-offs: performance versus scalability, latency versus throughput, and availability versus consistency. After that, the path moves into specific components such as DNS, CDNs, and load balancers. This order builds vocabulary before asking you to combine parts into a design.

## Why it exists

System design spans many resources and techniques. A guided entry point gives you a shared vocabulary without presenting every detail at once. Learning the trade-offs early also helps you see why there is no single best component or architecture for every workload.

## When to use it

Use this path when you are new to system design or need a broad foundation before interview practice. Start broad and go deeper in a few areas rather than trying to master every topic at once. The primer's study guide adjusts the balance of breadth and depth to your timeline and experience.

## A real example

The primer's scalability resources use concrete building blocks. Clones and horizontal scaling add servers; caches store repeated results; replication copies data; partitioning splits it. The lecture and article introduce these ideas before the later chapters explain their individual trade-offs.

## Read more

- The System Design Primer, System design topics: start here
- Scalability lecture, Harvard
- Scalability for dummies, Lecloud
