## Key points

- HTTP carries requests and responses between clients and servers.
- TCP delivers ordered, intact data with retries and flow control.
- UDP sends datagrams without those reliability guarantees.
- RPC exposes remote operations that look like local calls.
- REST exposes resources and commonly serves public APIs.

## What it is

Communication protocols define how systems exchange data. HTTP is a request-response application protocol that can run over TCP or UDP. TCP is connection-oriented and reliable. UDP is connectionless and more efficient but may lose or reorder datagrams. RPC and REST are two ways to shape service interfaces.

## How it works

An HTTP request names a method and resource; the server returns content and status. TCP establishes a connection, tracks sequence numbers, acknowledges data and retransmits missing packets. UDP sends datagrams without that coordination. RPC stubs marshal arguments for a remote procedure and unmarshal its response. REST uses resource URIs, representations, HTTP verbs and status codes, with stateless and cacheable communication.

## The picture

The protocol diagram shows HTTP describing the message while TCP or UDP carries its bytes between client and server.

## Why it exists

A shared protocol lets independently built clients and services communicate. TCP protects data when loss or corruption is unacceptable. UDP avoids TCP's delay when stale data is less useful than lost data. RPC fits internal operations; REST gives public clients a uniform resource model. RPC couples clients to operations, while REST can require multiple requests for nested resources.

## When to use it

Use TCP when every byte must arrive intact and in order. Use UDP for low-latency real-time work when loss is preferable to delay. Choose REST for public HTTP APIs organized around resources. Choose RPC for internal operations when a known platform and tighter control justify stronger coupling.

## A real example

The primer's Pastebin and Twitter designs use REST for public APIs and suggest RPC internally. HTTP methods map to resource actions. DNS and real-time media illustrate where connectionless UDP can fit better than TCP's handshakes and retries.

## Read more

- The System Design Primer, Communication protocols
- The System Design Primer, Pastebin solution
- The System Design Primer, Twitter timeline and search
