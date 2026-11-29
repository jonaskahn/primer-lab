## Key points

- A CDN serves content from proxy servers near users.
- It reduces user latency and origin server load.
- Push CDNs receive content when it changes.
- Pull CDNs fetch content on the first request.
- TTL limits caching time, but content can still be stale.

## What it is

A content delivery network is a distributed set of proxy servers that cache and serve web content. Static HTML, CSS, JavaScript, photos and videos are common uses. DNS resolution directs the client to a CDN server, and some CDNs can also handle dynamic content.

## How it works

In a push CDN, you upload new or changed content and rewrite URLs to point at the CDN. You control when content expires. In a pull CDN, content stays on your origin server until the first user requests it through the CDN. That first request is slower while the edge server fetches and caches the content. A TTL controls how long it stays cached.

## The picture

The CDN diagram shows an edge cache hit returning nearby and a miss fetching from the origin; the scene makes the distance visible.

## Why it exists

Nearby servers shorten the path between the user and the content. Requests answered by the CDN no longer consume origin server capacity. Push CDNs avoid repeated origin fetches but require more CDN storage. Pull CDNs keep less content at the edge, but expired files can be fetched again even when they have not changed.

## When to use it

Use a push CDN for a small set of files or content that changes rarely. Use a pull CDN for heavy traffic, where only recently requested files need to stay cached. Weigh CDN cost against the origin capacity you would otherwise need.

## A real example

The primer uses static site files, photos and videos as typical CDN content. Amazon CloudFront is its example of a CDN that also supports dynamic content. Serving those files from nearby edge servers lets the origin focus on requests the CDN cannot answer.

## Read more

- The System Design Primer, Content delivery network
- The System Design Primer, Push and pull CDNs
