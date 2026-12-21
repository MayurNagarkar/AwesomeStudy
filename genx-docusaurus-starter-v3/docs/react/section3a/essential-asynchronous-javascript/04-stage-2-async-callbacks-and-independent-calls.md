---
id: 04-stage-2-async-callbacks-and-independent-calls
title: "Stage 2: Async Callbacks and Independent Calls"
sidebar_label: "Stage 2: Async Callbacks and Independent Calls"
sidebar_position: 4
slug: /react/section3a/essential-asynchronous-javascript/04-stage-2-async-callbacks-and-independent-calls
description: "Stage 2: Async Callbacks and Independent Calls"
last_update:
  date: 2026-12-19
---

# Stage 2: Async Callbacks and Independent Calls

## STAGE 2

- Functions are independent of each other
- Each Function returns instantly even if it takes time for work -> by handoff its work to browser to do it later

```js title="script3.js"
// 📦 STAGE 2 - ASYNC CALLBACKS, INDEPENDENT CALLS (no dependency between them)

/*
getUser , getPosts , getComments
no one depends on the result of the other.
*/

function getUser(userId, callback) {
    console.log("fetching user...");

    // 🛜 hand-off below to browser - does NOT freeze JS
    setTimeout(() => {
        callback({ id: userId, name: "Mayur" }); // ⏱️ runs 1s LATER
    }, 1000);
}

function getPosts(userId, callback) {
    console.log("fetching posts...");

    // 🛜 hand-off below to browser - does NOT freeze JS, independent of getUser
    setTimeout(() => {
        callback([{ id: "p1", title: "My first post" }]); // ⏱️ runs 1s LATER
    }, 1000);
}

console.log("A - start");

// 📦 no nesting needed
// getPosts doesn't need anything from getUser
getUser(1, (user) => console.log("user arrived:", user));     // fires ~1s later
getPosts(99, (posts) => console.log("posts arrived:", posts)); // fires ~1s later, same time

console.log("B - runs IMMEDIATELY, before either callback fires");

/*
💻 OUTPUT:
A - start
fetching user...
fetching posts...
B - runs IMMEDIATELY, before either callback fires

... ⏱️ ~1s passes, JS free the whole time ...

user arrived: { id: 1, name: 'Mayur' }
posts arrived: [ { id: 'p1', title: 'My first post' } ]
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Stage 2: Async Callbacks and Independent Calls](/img/react/section3a/essential-asynchronous-javascript/04-stage-2-async-callbacks-and-independent-calls/section3a_page-0004.jpg)

</details>
