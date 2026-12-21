---
id: 06-stage-3a---async-callbacks-and-dependent-calls
title: "Stage 3A - Async Callbacks and Dependent Calls"
sidebar_label: "Stage 3A - Async Callbacks and Dependent Calls"
sidebar_position: 6
slug: /react/section3a/essential-asynchronous-javascript/06-stage-3a---async-callbacks-and-dependent-calls
description: "Stage 3A - Async Callbacks and Dependent Calls"
last_update:
  date: 2026-12-19
---

# Stage 3A - Async Callbacks and Dependent Calls

## STAGE 3A

- **Functions are dependent of each other**
- **Each Function returns instantly even if it takes time for work** - by handoff its work to browser to do it later
- **function take a nextfunction as callback to execute it later by itself**

---

### script4A.js

```js title="script4A.js"
// Ⓢ STAGE 3A - ASYNC CALLBACKS, DEPENDENT CALLS (callback hell)
/*
  getUser -> getPosts NEEDS user.id
  can only start once the previous one hands back its result.
*/

function getUser(userId, callback) {
  console.log("fetching user...");
  const user = { id: userId, name: "Mayur" };

  setTimeout(() => callback(user), 1000);
}

// Ⓢ getPosts needs getUser's user.id
function getPosts(userId) {
  console.log("fetching posts...");
  const posts = [{ postId: "p1", title: "My first post" }];

  console.log("B - final posts:", posts);
}

console.log("A - start");
getUser(1,
  function(user) { getPosts(user.id); }
);
console.log("C - runs immediately, before ANY nested callback fires");

/*
  OUTPUT (with real timing):
  A - start
  fetching user...
  C - runs immediately, before ANY nested callback fires
  ⏱ (~1s later) fetching posts...
  B - final posts: [ { postId: 'p1', title: 'My first post' } ]
*/
```

---

### script4B.js

```js title="script4B.js"
// Ⓢ STAGE 3B - ASYNC CALLBACKS, DEPENDENT CALLS (callback hell)
/*
  getUser -> getPosts NEEDS user.id -> getComments NEEDS posts[0].id
  can only start once the previous one hands back its result.
*/

function getUser(userId, callback) {
  console.log("fetching user...");
  const user = { id: userId, name: "Mayur" };

  setTimeout(() => callback(user), 1000);
}

// Ⓢ getPosts needs getUser's user.id
function getPosts(userId, callback) {
  console.log("fetching posts...");
  const posts = [{ postId: "p1", title: "My first post" }];

  setTimeout(() => callback(posts), 1000);
}

// Ⓢ getComments needs getPosts's posts[0].postId
function getComments(postId, callback) {
  console.log("fetching comments...");
  const comments = ["nice post!", "great read"];

  setTimeout(() => callback(comments), 1000);
}

console.log("A - start");
getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].postId, (comments) => {
      console.log("B - final comments:", comments);
    });
  });
});
console.log("C - runs immediately, before ANY nested callback fires");

/*
  OUTPUT (with real timing):
  A - start
  fetching user...
  C - runs immediately, before ANY nested callback fires
  ⏱ (~1s later) fetching posts...
  ⏱ (next ~1s later) fetching comments...
  ⏱ (next ~1s later) B - final comments: [ 'nice post!', 'great read' ]
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Stage 3A - Async Callbacks and Dependent Calls](/img/react/section3a/essential-asynchronous-javascript/06-stage-3a---async-callbacks-and-dependent-calls/section3a_page-0006.jpg)

</details>
