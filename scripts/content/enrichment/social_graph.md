## Key points

- Model people as vertices and friendships as unweighted edges.
- Breadth-first search finds the shortest path by number of friendships.
- Shard people across servers and use a lookup service to find them.
- Cache person data and past traversals to reduce repeated work.

## What it is

A social graph stores people and their friendships so a service can answer relationship questions. This exercise finds the shortest path between two people: the chain with the fewest friendships. Edges have no weights, so every step counts the same.

## How it works

Each person record holds an id, a name and a list of friend ids. The graph service uses a lookup service to find the person server that stores each person. It starts a queue with the source person, marks that person visited and checks each person as it leaves the queue. It adds unvisited friends and records the previous person for each one. When it reaches the destination, it follows those previous-person links backwards to rebuild the path.

## The picture

The core services diagram shows the graph API reaching a graph builder, friend service, ranking service and graph store.

## Why it exists

The graph cannot fit on one machine, but a shortest-path search still needs to cross shards. Separating lookup from person storage keeps each server responsible for a subset of users. Caching helps because traffic is uneven: well-connected people and repeated searches cause the same person records to be fetched again.

## When to use it

Use breadth-first search when every friendship has equal cost and the user needs the shortest chain, not a ranked list of possible chains. Shard when the graph outgrows one machine. Add time or hop limits when an exhaustive search could take too long.

## A real example

The primer assumes 100 million users with an average of 50 friends each, about 5 billion relationships, and 1 billion searches per month. Its sample friend search returns foo, bar and baz in order. Starting at foo, the service can reach baz through bar and reconstruct that order from the recorded previous-person links.

## Read more

- The System Design Primer, Social network solution
- The System Design Primer, Graph database
- The System Design Primer, Sharding
- The System Design Primer, Cache
