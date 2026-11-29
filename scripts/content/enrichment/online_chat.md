## Key points

- The model covers users, friendships and text-only private or group chats.
- `UserService` tracks users and friend-request workflows.
- A user keeps friends, chats and requests in maps keyed by id.
- A chat stores its users and timestamped messages.

## What it is

This is an object model for online chat, not a scaled messaging service. It covers adding and removing users, sending and answering friend requests, inviting friends to chats, and posting text messages in private or group conversations. Scaling is explicitly outside the initial problem.

## How it works

`UserService` keeps users in `users_by_id`. Each user keeps friends, private chats, group chats, and sent and received requests in separate maps. `PrivateChat` starts with two users; `GroupChat` supports adding and removing users. Both inherit `Chat`, which holds a chat id, user list and messages. A `Message` has an id, text and timestamp. An `AddRequest` records two user ids, its status and timestamp.

## The picture

The class diagram shows a user sending a message to a chat room that stores it for the room's members.

## Why it exists

Separating user management, social relationships and conversations keeps each responsibility small. A shared `Chat` base avoids duplicating user and message storage, while subclasses express different membership rules. The trade-off is maintaining related maps and references together. Many methods are placeholders, so the source defines the structure rather than a working server.

## When to use it

Use this shape to model text conversations, friendships and chat membership in one application. Add delivery, persistence, networking and scaling concerns only when the problem expands beyond the source's initial scope.

## A real example

The proposed `message_user` method takes a friend id and looks up that friend's private chat. The proposed `message_group` method takes a group id and uses the group-chat map. `GroupChat` exposes methods to add and remove users. These operations are placeholders in the source, not a working implementation.

## Read more

- The System Design Primer, Object-oriented design: online chat
