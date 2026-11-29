## Key points

- CAP covers consistency, availability, and partition tolerance.
- Consistency means each read receives the latest write or an error.
- Availability means every request gets a response, possibly stale.
- A network partition forces a choice between consistency and availability.

## What it is

In a distributed system, data has copies and networks can fail. CAP says that during a partition, a system cannot guarantee both latest-value-or-error reads and a response to every request. Partition tolerance is required because networks are unreliable, so the practical choice is CP or AP.

## How it works

When nodes cannot communicate, a CP system may wait for the partitioned node and time out rather than return stale data. An AP system responds from the most readily available node, which may hold an older version. Once the partition heals, writes can take time to propagate. CP suits atomic reads and writes; AP suits continued service.

## The picture

The CAP diagram shows a network partition forcing a choice between consistent and available reads.

## Why it exists

A partition prevents nodes from exchanging updates. Returning the newest value may require waiting for unreachable data, while answering every request may require serving an older copy. CAP makes that conflict explicit. CP can turn a partition into errors; AP can keep the service running with temporary stale reads.

## When to use it

Choose CP when business rules require atomic reads and writes. Choose AP when the system must keep working despite external errors or can accept eventual consistency. Choose based on the guarantee the operation needs during a partition.

## A real example

DNS is the primer's example of eventual consistency. Cached mappings can be stale, and updates propagate over time. This fits AP's willingness to answer from available data rather than wait for the latest version everywhere. CP instead protects atomic reads and writes at the cost of possible timeouts.

## Read more

- CAP theorem revisited
- A plain English introduction to CAP theorem
- CAP FAQ
