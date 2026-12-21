---
id: 08-stage-4-promises-flatter-code
title: "Stage 4 — Promises (Flatter Code)"
sidebar_label: "Stage 4 — Promises (Flatter Code)"
sidebar_position: 8
slug: /react/section3a/essential-asynchronous-javascript/08-stage-4-promises-flatter-code
description: "Stage 4 — Promises (Flatter Code)"
last_update:
  date: 2026-12-19
---

# Stage 4 — Promises (Flatter Code)

## Stage 4 — Promises (same async, flatter code)

- **Functions are dependent on each other**
- **Each function returns instantly** even if it takes time for work — by handing off its work to the browser/environment to complete later.
- **Function does not pass a `nextFunction` as a callback** to execute it later by itself.
- **Function returns a Promise**, and `promise.then(...)` takes the `nextFunction` as a callback which is executed by the Event Loop.

```js title="script5.js"
// STAGE 4 - PROMISES (same async, flatter code)

/*
getUser -> getPosts NEEDS user.id -> getComments NEEDS posts[0].id
instead of taking a callback as parameter, now RETURN a Promise .
*/

function getUser(userId) {
  return new Promise((resolve) => {
    console.log("fetching user...");
    setTimeout(() => resolve({ id: userId, name: "Mayur" }), 1000);
  });
}

function getPosts(userId) {
  return new Promise((resolve) => {
    console.log("fetching posts...");
    setTimeout(() => resolve([{ id: "p1", title: "My first post" }]), 1000);
  });
}

function getComments(postId) {
  return new Promise((resolve) => {
    console.log("fetching comments...");
    setTimeout(() => resolve(["nice post!", "great read"]), 1000);
  });
}

console.log("A - start");

getUser(1)
  // doesn't block, returns a pending Promise immediately because settling not happened yet because of setTimeout(...)
  .then((user) => getPosts(user.id))
  // runs after getUser's promise settles, here input is getUser's promise's resolved value
  .then((posts) => getComments(posts[0].id))
  // runs after getPosts' promise settles, here input is getPosts' promise's resolved value
  .then((comments) => console.log("B - final comments:", comments))
  // one catch() handles errors from any of the 3 steps
  .catch((err) => console.error("X one handler catches ANY step's error:", err));

console.log("C - runs immediately, before any .then() fires");
```

### How Promise Chaining Works Under the Hood

:::info Key Concept: Each `.then()` / `.catch()` returns a NEW Promise

```text
P1 = getUser(1)
     reaction: (user) => getPosts(user.id)
P2 = P1.then(...)
     reaction: (posts) => getComments(posts[0].id)
P3 = P2.then(...)
     reaction: (comments) => console.log(...)
P4 = P3.then(...)
     reaction: .catch((err) => console.error(...))

A rejection passes down the chain until .catch
```
:::

### Output

```text
A - start
fetching user...
C - runs immediately, before any .then() fires
(~1s) fetching posts...
(~1s) fetching comments...
(~1s) B - final comments: [ 'nice post!', 'great read' ]
```

---

<details className="accr">
<summary>Source Image</summary>

![Stage 4 — Promises (Flatter Code)](/img/react/section3a/essential-asynchronous-javascript/08-stage-4-promises-flatter-code/section3a_page-0008.jpg)

</details>
