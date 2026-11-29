## Key points

- Separate web request handling from application business logic.
- Scale and configure the two layers independently.
- Small services can own one business capability and deploy independently.
- Service discovery tracks names, addresses, ports and health.
- Independent services add deployment and operational complexity.

## What it is

The application layer, also called the platform layer, runs business logic behind the web layer. The web layer receives and routes requests; application services perform the work. Separating them lets each layer scale for its own workload.

## How it works

A web server forwards a request to an application server. Adding an API can mean adding application servers without adding web servers. Application workers can also run expensive work asynchronously. Microservices take the separation further: each service runs its own process and communicates through a lightweight interface. Service discovery keeps a registry of names, addresses and ports, while health checks help detect failed services.

## The picture

The services diagram shows a gateway routing a call to a service and service discovery choosing an instance.

## Why it exists

Separating responsibilities lets teams change and scale business logic without changing the web tier. Small services with clear ownership support faster planning and independent releases. A discovery registry avoids hard-coding the address of every service. The cost is a different architecture and operations model, with more deployments to manage.

## When to use it

Use a separate application layer when web traffic and business work need different capacity or configuration. Consider microservices when independent deployment and clear service ownership matter enough to justify the overhead. A monolith may be simpler when the system is small and the split adds little value.

## A real example

The primer suggests Pinterest services for user profiles, followers, feeds, search and photo uploads. In the Twitter solution, the web server sends requests to write, read, search and timeline services. This separates public request handling from each service's business work.

## Read more

- The System Design Primer, Application layer
- The System Design Primer, Twitter timeline and search
