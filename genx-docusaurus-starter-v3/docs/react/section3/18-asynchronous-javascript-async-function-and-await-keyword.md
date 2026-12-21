---
id: 18-asynchronous-javascript-async-function-and-await-keyword
title: "Asynchronous JavaScript: Async Function and Await Keyword"
sidebar_label: "Asynchronous JavaScript: Async Function and Await Keyword"
sidebar_position: 18
slug: /react/section3/18-asynchronous-javascript-async-function-and-await-keyword
description: "Asynchronous JavaScript: Async Function and Await Keyword"
last_update:
  date: 2026-12-19
---

# Asynchronous JavaScript: Async Function and Await Keyword

## [31] Asynchronous JavaScript: Async function/Await keyword

```js
// return value of async function is always Promise

async function getTodos() {
  const res = await fetch('https://jsonplaceholder.typicode.com/todos');
  const data = await res.json();
  console.log(data);

  return data; <-- Promise
}

const todos = getTodos();
console.log(todos); // Promise { <pending> }

console.log("jonas");

/*
jonas

{data}
*/
```

:::info Key Takeaways
- The return value of an `async` function is **always a Promise**.
- The `await` keyword pauses the execution of the async function until the Promise is fulfilled.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Asynchronous JavaScript: Async Function and Await Keyword](/img/react/section3/essential-javascript/18-asynchronous-javascript-async-function-and-await-keyword/section3_page-0018.jpg)

</details>
