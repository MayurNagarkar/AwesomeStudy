---
id: 03-stage-0-and-stage-1-synchronous-vs-instant-execution
title: "Stage 0 and Stage 1: Synchronous vs Instant Execution"
sidebar_label: "Stage 0 and Stage 1: Synchronous vs Instant Execution"
sidebar_position: 3
slug: /react/section3a/essential-asynchronous-javascript/03-stage-0-and-stage-1-synchronous-vs-instant-execution
description: "Stage 0 and Stage 1: Synchronous vs Instant Execution"
last_update:
  date: 2026-12-19
---

## Stage 0 and Stage 1: Synchronous vs Instant Execution

## STAGE 0 -> Each Function returns instantly
## STAGE 1 -> Each Function returns in some time -> Blocks other functions execution

:::info Comparison
Side-by-side comparison of synchronous instant returns versus blocking execution in JavaScript.
:::

### `script1.js` (Stage 0: Plain - nothing to wait for, no async)

```js title="script1.js"
// STAGE 0 Plain (nothing to wait for, no async)

/*
🔦
Async only matters once a function CAN'T return its value instantly
(e.g. a real network call).
*/

function getUser(userId) {
    console.log("getUser running");
    return { id: userId, name: "Mayur" }; // ✅ returns instantly
}

function getPosts(userId) {
    console.log("getPosts running");
    return [{ id: "p1", title: "My first post" }]; // ✅ returns instantly
}

function getComments(postId) {
    console.log("getComments running");
    return ["nice post!", "great read"]; // ✅ returns instantly
}

console.log("A - start");

const user = getUser(1);                  // ⏱️✅ runs fully, THEN next line starts
const posts = getPosts(user.id);           // ⏱️✅ runs fully, THEN next line starts
const comments = getComments(posts[0].id);

console.log("B - final comments:", comments);

/*
👉 OUTPUT:
A - start
getUser running
getPosts running
getComments running
B - final comments: [ 'nice post!', 'great read' ]
*/
```

### `script2.js` (Stage 1: Synchronous Blocking - the problem)

```js title="script2.js"
// STAGE 1 - SYNCHRONOUS BLOCKING (the problem)

/*
❌
for 6 seconds the tab can't do ANYTHING - no clicks, no scrolling, nothing renders.
*/

function getUserBlocking(userId) {
    console.log("fetching user...");
    const start = Date.now();
    while (Date.now() - start < 2000) {} // 🛑 JS FREEZES here - nothing else can run
    return { id: userId, name: "Mayur" };
}

function getPostsBlocking(userId) {
    console.log("fetching posts...");
    const start = Date.now();
    while (Date.now() - start < 2000) {} // 🛑 freezes 2s more
    return [{ id: "p1", title: "My first post" }];
}

function getCommentsBlocking(postId) {
    console.log("fetching comments...");
    const start = Date.now();
    while (Date.now() - start < 2000) {} // 🛑 freezes 2s more
    return ["nice post!", "great read"];
}

console.log("A - start");

const user = getUserBlocking(1);                   // ⏱️ 🛑 blocks 2s
const posts = getPostsBlocking(user.id);           // ⏱️ 🛑 blocks 2s more
const comments = getCommentsBlocking(posts[0].id); // ⏱️ 🛑 blocks 2s more

console.log("B - final comments:", comments); // only after 6 FROZEN seconds

/*
👉 OUTPUT (6 real seconds later, tab frozen the whole time):
A - start
fetching user...
fetching posts...
fetching comments...
B - final comments: [ 'nice post!', 'great read' ]
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Stage 0 and Stage 1: Synchronous vs Instant Execution](/img/react/section3a/essential-asynchronous-javascript/03-stage-0-and-stage-1-synchronous-vs-instant-execution/section3a_page-0003.jpg)

</details>
