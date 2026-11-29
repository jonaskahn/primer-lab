## Key points

- Load balancers spread requests across application servers or databases.
- Health checks keep traffic away from unhealthy servers.
- Routing can use load, sessions, network details or request content.
- Layer 7 routing is flexible; layer 4 uses fewer resources.
- Active-passive or active-active balancers avoid relying on one.

## What it is

A load balancer sits between clients and computing resources. It selects a server for each incoming request, waits for the response and returns that response to the right client. Software balancers such as HAProxy and hardware appliances are both options.

## How it works

The balancer applies a routing rule such as round robin, least loaded or session persistence. Round robin spreads requests in order, while weighted round robin gives some servers more requests. Health checks stop traffic going to unhealthy servers. Layer 4 routing uses source and destination IP addresses and ports, not packet contents. Layer 7 can inspect headers, messages and cookies, terminate traffic and open a new connection to the chosen server.

## Why it exists

Spreading requests prevents one resource from being overloaded and supports horizontal scaling with more servers. Removing unhealthy servers helps availability. SSL termination moves encryption work away from backends, and session persistence can keep a client on the same instance. The trade-offs are extra complexity and a possible bottleneck if the balancer itself is undersized or misconfigured.

## When to use it

Use a load balancer when several servers perform the same job, and size it for the traffic it will handle. Choose layer 4 when simple transport-level routing and lower resource use matter. Choose layer 7 when routing by request details matters. Keep backends stateless or store sessions in a shared database or persistent cache.

## A real example

The primer's layer 7 example sends video requests to servers that host videos and billing requests to security-hardened servers. Those servers perform different work, so inspecting the request lets the balancer route traffic that simple packet-level forwarding cannot distinguish.

## The picture

Three clients send requests through one load balancer to servers A, B and C. Server C is slower, and a server can be taken out of service.

## Read more

- The System Design Primer, Load balancer
- The System Design Primer, Horizontal scaling
