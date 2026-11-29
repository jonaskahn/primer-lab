## Key points

- Twitter serves user timelines, home timelines and keyword search.
- The write path stores a tweet, fans it out and adds it to search.
- Home timelines keep tweet and user IDs in a memory cache.
- Fast posting does not mean every follower receives the tweet immediately.
- Very large followings need a different fan-out strategy.

## What it is

This design supports posting, reading personal activity, reading a combined home timeline and searching tweet text. It assumes uneven traffic, fast posting and timeline reads, high availability and a read-heavy service. Firehose streams, visibility filtering and analytics are out of scope.

## How it works

The write API saves a user's tweet in SQL and calls fan-out. Fan-out finds followers through the user graph, inserts the tweet into their cached home timelines, stores media in an object store, updates search and queues notifications. The read API gets cached IDs, then fetches tweet and user details in batches. Search parses the query and asks the search cluster to rank matching tweets.

## The picture

The scaled diagram shows read, write and search APIs above timeline, fan-out, search, user graph and notification services. Memory holds timeline IDs, SQL stores tweets and object storage holds media.

## Why it exists

Computing every home timeline at read time would multiply database work. Precomputing it trades memory and write work for fast reads: fan-out does one lookup and insert per follower. Keeping only a few hundred recent tweets and only active users' timelines limits memory. Notifications run through a queue so slow delivery does not block posting. The costs are duplicated timeline data, delayed delivery and extra services to operate.

## When to use it

Use fan-out for social feeds where many users read content from accounts they follow and timeline reads must be fast. User timelines can stay in SQL because they contain only one user's tweets. Avoid eager fan-out for accounts with millions of followers. Fetch their tweets at read time and merge them with the cached timeline. Reorder results if delayed fan-out changes chronology.

## A real example

The primer assumes ten follower deliveries per tweet and estimates five billion fan-out deliveries per day. A Redis list can hold each home timeline's `tweet_id` and `user_id` pairs. Inactive users' timelines can be rebuilt from SQL when they return. The search cluster may need tweets in memory to keep search latency low.

## Read more

- The System Design Primer, Twitter timeline and search solution
- The System Design Primer, Asynchronism
- The System Design Primer, Cache
