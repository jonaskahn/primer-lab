## Key points

- A reverse proxy gives public clients one entry point to internal services.
- It forwards requests and returns the backend's response.
- It can terminate SSL, compress, cache and serve static content.
- It hides backend servers and can block IPs or limit connections.
- It is useful with one server; load balancing fits multiple servers.

## What it is

A reverse proxy is a web server that presents a unified interface for internal services. A client sends a request to the proxy, which forwards it to a server that can fulfill it. The proxy then returns that server's response to the client.

## How it works

The proxy can apply controls such as IP blocklists and per-client connection limits. It can terminate SSL, compress responses or return cached content. It can also serve static HTML, CSS, JavaScript, photos and videos directly. For other requests, it forwards the request to a backend server and relays the response.

## Why it exists

The proxy centralizes public-facing work and hides backend details. Clients see only its IP address, so servers can be scaled or reconfigured without changing what clients contact. SSL termination, compression, caching and static serving can reduce work for application servers. The costs are added complexity and a single point of failure unless failover is configured.

## When to use it

Use a reverse proxy even with one web or application server when you want these controls in one place. With multiple servers serving the same function, it can also load balance between them. Choose a redundant setup when the proxy must not become a single point of failure.

## A real example

In the primer's Pastebin design, the web server runs as a reverse proxy. It forwards paste creation requests to the Write API and paste reads to the Read API. This provides one public entry point while clients avoid contacting either internal API directly.

## The picture

The internet client sends requests and responses through a public reverse proxy. It hides the backend servers that handle those requests.

## Read more

- The System Design Primer, Reverse proxy (web server)
- The System Design Primer, Load balancer vs reverse proxy
- The System Design Primer, Pastebin solution
