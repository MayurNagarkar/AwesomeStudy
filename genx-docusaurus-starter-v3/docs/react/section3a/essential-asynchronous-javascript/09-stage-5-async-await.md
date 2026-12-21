---
id: 09-stage-5-async-await
title: "Stage 5: Async/Await"
sidebar_label: "Stage 5: Async/Await"
sidebar_position: 9
slug: /react/section3a/essential-asynchronous-javascript/09-stage-5-async-await
description: "Stage 5: Async/Await"
last_update:
  date: 2026-12-19
---

# Stage 5: Async/Await

## ✨ STAGE 5 — ASYNC/AWAIT (same Promises, reads like sync code)

- **Functions are dependent on each other**
- **Each Function returns instantly** even if it takes time for work — by handing off its work to the browser to do it later
- Function does **not** pass a `nextFunction` as a callback to execute it later by itself
- `async` function always returns a **Promise**
- `await` pauses only that function; the rest of it resumes later via the Event Loop (like `.then`)

---

```javascript title="script6.js"
// STAGE 5 - ASYNC/AWAIT (same Promises, reads like sync code)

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

async function run() {
  try {
    const user = await getUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log("B - final comments:", comments);
  } catch (err) {
    console.error(err); // errors from any step
  }
}

console.log("A - start");
run();
console.log("C - runs before B");
```

### Expected Output

```text
OUTPUT:
  A - start
  fetching user...
  C - runs before B
  (~1s) fetching posts...
  (~1s) fetching comments...
  (~1s) B - final comments: [ 'nice post!', 'great read' ]
```

---

<details className="accr">
<summary>Source Image</summary>

![Stage 5: Async/Await](/img/react/section3a/essential-asynchronous-javascript/09-stage-5-async-await/section3a_page-0009.jpg)

</details>
