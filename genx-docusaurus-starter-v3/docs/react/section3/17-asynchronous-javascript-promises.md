---
id: 17-asynchronous-javascript-promises
title: "Asynchronous JavaScript Promises"
sidebar_label: "Asynchronous JavaScript Promises"
sidebar_position: 17
slug: /react/section3/17-asynchronous-javascript-promises
description: "Asynchronous JavaScript Promises"
last_update:
  date: 2026-12-19
---

# Asynchronous JavaScript Promises

## [30] Asynchronous JavaScript: Promises

```js
// console.log(fetch('https://jsonplaceholder.typicode.com/todos'));
// above take times because it needs time to fetch the request
// Promise { <pending> }

// fetch result can be pending, fullfilled, rejected
// fetch result send data successfully then after that
//   Promise goes to fullfilled state and we can use 'then()' method on it.
// fetch('https://jsonplaceholder.typicode.com/todos').then()
// then() also return Promise

fetch('https://jsonplaceholder.typicode.com/todos')
  .then(res => res.json())
  .then(data => console.log(data));

console.log('jonas');

/*
jonas

{data}
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Asynchronous JavaScript Promises](/img/react/section3/essential-javascript/17-asynchronous-javascript-promises/section3_page-0017.jpg)

</details>
