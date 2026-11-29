## Key points

- Failover and replication work together to support high availability.
- Active-passive keeps one server on standby to take over.
- Active-active shares traffic between working servers.
- Failover adds hardware and complexity and can lose unreplicated writes.

## What it is

Availability patterns reduce downtime when a server or component fails. Failover moves service to another server; replication keeps data copies on other nodes. They work together: a standby can take traffic, while replicated data gives it something to serve.

## How it works

In active-passive failover, active and passive servers exchange heartbeats. If heartbeats stop, the passive node takes the active IP address and resumes service. Hot standby is already running; cold standby must start. In active-active, both nodes handle traffic, and DNS or application logic must know their addresses. Replication uses master-slave or master-master copies.

## The picture

The replication diagram shows writes reaching the master and copies reaching read replicas; the failover scene shows a replica taking over.

## Why it exists

A single server is a single point of failure. Standby servers provide somewhere to move traffic, and replication provides copies of the data. The primer measures availability as uptime: components in sequence multiply availability, while components in parallel reduce the chance that both fail. More redundancy adds hardware and complexity.

## When to use it

Use active-passive when only one server should handle traffic and takeover downtime is acceptable. Use active-active when both servers should share load. Add replication when data must survive a node failure. Choose hot or cold standby according to how much downtime the service can accept.

## A real example

The Pastebin solution includes SQL write master-slave failover and replication. This gives writes a primary node and copies data to other nodes; if the primary fails, another can take over. Writes not replicated before failure can still be lost. For two 99.9% components, the primer calculates 99.8% availability in sequence and 99.9999% in parallel.

## Read more

- Scalability, availability, stability, patterns
- Multi-master replication
- The System Design Primer, Pastebin solution
