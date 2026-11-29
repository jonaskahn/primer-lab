## Key points

- DNS translates a domain name into an IP address.
- Authoritative servers are arranged in a hierarchy.
- DNS servers, browsers and operating systems cache answers.
- Caching speeds lookups but can return stale answers.

## What it is

DNS is the naming system that lets people use names such as www.example.com instead of IP addresses. A resolver starts a lookup, and the answer tells the client which address to contact. Records can also identify mail servers or point one name to another.

## How it works

Your router or ISP tells your device which DNS server to contact. The resolver follows the hierarchy until it gets an answer. DNS servers cache mappings, and the browser or operating system may also cache them. The record's time to live, or TTL, limits how long an answer can be reused. Common records include A for an address, MX for mail and CNAME for an alias.

## The picture

The DNS scene follows a name from the browser through resolvers to the authoritative server.

## Why it exists

DNS separates a service's public name from the IP addresses behind it. That makes names easier to remember and allows managed services to route users by weight, latency or location. Caching avoids a full lookup every time. The cost is lookup delay, operational complexity and exposure to attacks; an unavailable DNS service can make a site unreachable even when its servers are healthy.

## When to use it

Use DNS for public names and for routing users among endpoints. Choose routing rules that match your needs, such as taking a server out of rotation during maintenance. Remember that cached answers may delay a change until their TTL expires.

## A real example

Cloudflare and Amazon Route 53 are managed DNS services named in the primer. Weighted round robin can send some users to one cluster and others to another. It can support A/B testing, balance clusters of different sizes or keep traffic away from servers under maintenance.

## Read more

- The System Design Primer, Domain name system
