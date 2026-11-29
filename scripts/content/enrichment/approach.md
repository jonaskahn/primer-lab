## Key points

- Lead an open-ended conversation, using four steps as a guide.
- Scope use cases, constraints, and assumptions before drawing components.
- Sketch the important components and connections, and justify the design.
- Explore core components in detail, then address bottlenecks when scaling.
- Discuss trade-offs and use hand estimates to test capacity assumptions.

## What it is

A system design interview is an open-ended conversation that you are expected to lead. The primer gives four steps as a guide, not a rigid script: outline requirements, create a high-level design, design core components, and scale the design.

## How it works

First, ask who will use the system and how. Clarify its inputs and outputs, expected users, data volume, requests per second, and read-to-write ratio. State assumptions and narrow the scope.

Second, sketch the main components and connections. Include all important parts and explain why you chose them.

Third, dive into the core components. For a URL shortener, the primer suggests discussing hash generation and storage, MD5 or Base62, collisions, SQL or NoSQL, schema, database lookup, and API and object-oriented design.

Finally, identify bottlenecks under the stated constraints. Consider load balancing, horizontal scaling, caching, and sharding where needed. Discuss each option's trade-offs. Back-of-the-envelope calculations, powers of two, and latency figures can support your estimates.

## The picture

The interview map moves from the question through use cases, constraints and a high-level design to bottlenecks and estimates.

## Why it exists

The steps turn a broad prompt into a sequence of decisions. Requirements set the scale and scope, the high-level sketch exposes the main components, detailed design tests their fit, and scaling addresses limits. Keeping the discussion grounded in assumptions makes each choice easier to justify.

## When to use it

Use this sequence when answering an open-ended system design question, especially in an interview. It also helps when working through the primer's sample solutions. Let the conversation guide the depth rather than trying to cover every possible component.

## A real example

For a URL shortener, begin with expected traffic and the read-to-write ratio. Sketch key generation, storage, and lookup. Then discuss collisions and database choice before deciding whether caching, load balancing, horizontal scaling, or sharding is justified. Each step follows from the requirements instead of adding components by default.

## Read more

- The System Design Primer, How to approach a system design interview question
- Pastebin or Bit.ly solution
- Google Pro Tip: Use Back of the Envelope Calculations
