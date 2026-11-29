## Key points

- Encrypt data in transit and at rest.
- Sanitize input to help prevent cross-site scripting.
- Use parameterized queries to prevent SQL injection.
- Give each component only the privileges it needs.
- Expose only required ports and trusted administrative access.

## What it is

Security protects data and operations from unauthorized access and hostile input. The primer's baseline covers encryption, safe handling of user input, parameterized database queries and least privilege.

## How it works

Encryption in transit protects data as it crosses a network; encryption at rest protects stored data. Input sanitization prevents user content from becoming executable markup. Parameterized queries keep data separate from SQL commands. Least privilege limits what each user, service and component can do. Network rules restrict exposed ports and administrative sources.

## The picture

The TLS diagram shows where encrypted traffic ends and which trust boundary protects the internal service.

## Why it exists

These controls reduce common ways systems lose confidentiality, integrity or availability. Sanitization and parameterized queries address different injection paths, so both matter. Limited privileges contain mistakes or compromise. Opening fewer ports reduces the attack surface. Security is part of each component's design, not only a final review.

## When to use it

Apply these controls whenever a system accepts user input, stores private data or communicates across a trust boundary. Give services only the data and permissions their task requires. Keep administrative access narrow and review exposed ports as components are added. Start with these basics even when deeper specialist controls are needed.

## A real example

The primer's AWS scaling design allows HTTP and HTTPS, limits SSH to trusted addresses and prevents unnecessary outbound connections. The Mint example stores a password hash rather than a plain password. Together they show network restriction, safe credential storage and limited access as basic design choices.

## Read more

- The System Design Primer, Security
- The System Design Primer, Scaling to millions of users on AWS
- The System Design Primer, Mint.com solution
