---
id: 05-callback-hell-vs-promise-in-javascript
title: "Callback Hell vs Promise in JavaScript"
sidebar_label: "Callback Hell vs Promise in JavaScript"
sidebar_position: 5
slug: /react/section3a/essential-asynchronous-javascript/05-callback-hell-vs-promise-in-javascript
description: "Callback Hell vs Promise in JavaScript"
last_update:
  date: 2026-12-19
---

## Callback Hell vs Promise in JavaScript

## Idea:

`getUser()` -> `getPosts()` -> `getComments()`

## Callback Hell:

A function computes its result, then itself calls the callback passed to it; that callback calls the next function.

- **Problem:** next call sits inside the previous one - nesting keeps growing.
- **We pass the next function as a callback.**

```js title="callbackHell.js"
getUser(id, function(user) {
    getPosts(user.id, function(posts) {
        getComments(posts[0].id, function(comments) {
            console.log(comments);
            // nested 3 levels deep - the "pyramid"
        });
    });
});
```

## Promises:

A function first settles its **Promise** with a result.

Using a `.then(...)` chain, the attached handlers get called via the **Event Loop**, which pushes them onto the **Call Stack**.

- **Benefit:** next call sits after the previous one - flat and easy to read.
- **We register the next function using `.then(...)`.**

```js title="promises.js"
getUser(id)
    .then(user => getPosts(user.id))
    .then(posts => getComments(posts[0].id))
    .then(comments => console.log(comments))
    .catch(err => console.error(err)); // one handler for all errors
```

> **handoff mechanism** (`callback` / `.then`)

---

<details className="accr">
<summary>Source Image</summary>

![Callback Hell vs Promise in JavaScript](/img/react/section3a/essential-asynchronous-javascript/05-callback-hell-vs-promise-in-javascript/section3a_page-0005.jpg)

</details>
