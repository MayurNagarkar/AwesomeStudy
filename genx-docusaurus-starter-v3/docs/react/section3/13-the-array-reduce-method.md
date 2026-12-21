---
id: 13-the-array-reduce-method
title: "The Array reduce() Method"
sidebar_label: "The Array reduce() Method"
sidebar_position: 13
slug: /react/section3/13-the-array-reduce-method
description: "The Array reduce() Method"
last_update:
  date: 2026-12-19
---

# The Array reduce() Method

## [27] The Array `reduce()` Method

:::note
`reduce()` does not mutate the original array.
:::

- Implement other methods using the `reduce` method.
- Reduces the entire array into a **single value**.
- Syntax: `reduce(callbackFn, accumaltorStartValue)`
- `accumaltorStartValue`: `number`, `array`, `object`, etc.

```javascript
// Ex: Add all pages of all books
const pagesAllBooks = books.reduce((accumaltor, book) => accumaltor + book.pages, 0);
console.log(pagesAllBooks);
// 3227
```

---

<details className="accr">
<summary>Source Image</summary>

![The Array reduce() Method](/img/react/section3/essential-javascript/13-the-array-reduce-method/section3_page-0013.jpg)

</details>
