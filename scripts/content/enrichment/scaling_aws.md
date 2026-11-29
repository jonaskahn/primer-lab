## Key points

- Start with one box and scale only after measurements show a bottleneck.
- Move static content and the database onto separate services.
- Add load balancing and independent web and application tiers.
- Use caches, read replicas and autoscaling for read-heavy growth.

## What it is

Scaling a service is an iterative process: measure how it behaves under load, find the slow or overloaded component, improve that component, and measure again. On AWS, the primer starts with one EC2 web server and MySQL, then introduces managed services as users grow.

## How it works

Begin with a single box and vertical scaling, watching CPU, memory, IO and network metrics. When that becomes costly or couples web and database capacity, move static files to S3 and MySQL to RDS. Add a load balancer and web servers across availability zones, then separate web and application servers so each tier scales independently. Move static and some dynamic content to CloudFront. For heavy reads, try database caching first, then add ElastiCache and MySQL read replicas. Keep sessions in the shared cache so web servers stay stateless. Use autoscaling groups for predictable or metric-driven capacity changes, and queues with workers for background jobs.

## The picture

The picture traces requests from Route 53 through CloudFront to an Elastic Load Balancer. An Auto Scaling group connects to ElastiCache, RDS with read replicas and SQS workers; S3 serves assets, and analytics reads from RDS.

## Why it exists

A single server is simple but has no failover and eventually hits cost and capacity limits. Separating components lets each one scale for its own bottleneck and helps remove single points of failure. The trade-off is more moving parts, security work, operational complexity and potentially higher cloud cost.

## When to use it

Use vertical scaling while the service is small and simplicity matters most. Introduce each new tier only when benchmarks and profiling justify it. Autoscaling helps when load changes over time; asynchronous workers help when slow work does not need to finish inside the user's request.

## A real example

The primer scales from one user to tens of millions of users. At its 10 million-user stage, it assumes 100 billion reads and 1 billion writes per month, about 40,000 reads and 400 writes per second on average. Its design responds to measured bottlenecks: separate storage, scale the web tier, add caches and read replicas, then automate capacity and background work.

## Read more

- The System Design Primer, Scaling on AWS solution
- The System Design Primer, Horizontal scaling
- The System Design Primer, Master-slave replication
- The System Design Primer, Asynchronism
- The System Design Primer, Security
