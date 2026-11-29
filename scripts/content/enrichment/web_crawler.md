## Key points

- A crawler follows links from seed URLs to discover pages.
- A priority frontier decides which URL to fetch next.
- Duplicate URLs and similar page signatures prevent repeated work and cycles.
- Queues separate crawling from reverse-index and title/snippet generation.
- Popular searches can be cached instead of repeating the full search.

## What it is

A web crawler visits pages, stores their content and extracts links to more pages. This design builds a reverse index from words to pages, plus a static title and snippet for each page. Users then search those results. Anonymous users, fast search and high availability are assumed; personalisation, page rank and search analytics are out of scope.

## How it works

The crawler takes the highest-priority URL from `links_to_crawl`, checks its signature against `crawled_links` and either lowers its priority or fetches it. A new page is queued for reverse indexing and document generation, then recorded with its signature. Discovered links return to the frontier. Duplicate URLs are removed; similar content signatures catch pages at different addresses. Last-crawl timestamps drive regular refresh, with popular sites refreshed more often.

## The picture

The scaled diagram shows crawlers feeding two queues into reverse index and document services. Queries pass through web and query APIs to those services. A memory cache sits above a NoSQL link store.

## Why it exists

A crawler must cover a large, cyclic web without fetching the same content forever or falling behind. Ranking lets valuable pages run first. Signatures stop near-duplicates from consuming repeated storage and indexing work. Queues let fetching continue while slower index work runs separately. DNS caching and pooled connections reduce repeated network overhead. Freshness, bandwidth, storage growth and duplicate detection are the costs to manage.

## When to use it

Use scheduled crawling when search needs a maintained snapshot of public pages and the crawl has a defined scope. Popular pages may need shorter refresh intervals; a default weekly refresh is only a starting point. Respecting `robots.txt` gives site owners control over crawl frequency. Smaller URL lists can use simple duplicate removal; larger crawls need signature checks and distributed fetching.

## A real example

The primer estimates one billion links, refreshed about weekly, producing roughly four billion crawls each month. Redis sorted sets can rank frontier URLs while a key-value store holds pending and crawled links. At search time, the query service parses the term, asks the reverse index for matching pages and gets titles and snippets from the document service. Repeated popular queries can come from a memory cache.

## Read more

- The System Design Primer, Web crawler solution
- The System Design Primer, NoSQL
- The System Design Primer, Cache
