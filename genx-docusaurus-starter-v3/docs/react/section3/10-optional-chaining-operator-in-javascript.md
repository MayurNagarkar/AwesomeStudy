---
id: 10-optional-chaining-operator-in-javascript
title: "Optional Chaining Operator in JavaScript"
sidebar_label: "Optional Chaining Operator in JavaScript"
sidebar_position: 10
slug: /react/section3/10-optional-chaining-operator-in-javascript
description: "Optional Chaining Operator in JavaScript"
last_update:
  date: 2026-12-19
---

# Optional Chaining Operator in JavaScript

## Optional Chaining Operator

```js
function getTotalReviewCount(book) {
  // const goodreads = book.reviews.goodread.reviewsCount;
  const goodreads = book.reviews.goodreads?.reviewsCount;
  const librarything = book.reviews.librarything?.reviewsCount;
  return goodreads + librarything
}

console.log(getTotalReviewCount(book));
// NaN

// book.reviews.goodread?.reviewsCount;
// continue chaining if book.reviews.goodread is define, otherwise return undefined,
// dont throw error, TypeError: Cannot read properties of undefined

console.log(book.reviews.goodreads?.reviewsCount);
// undefined
```

:::tip Optional Chaining (`?.`)
The optional chaining operator stops the evaluation and returns `undefined` if the part before `?.` is `null` or `undefined`, preventing runtime errors like `TypeError: Cannot read properties of undefined`.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Optional Chaining Operator in JavaScript](/img/react/section3/essential-javascript/10-optional-chaining-operator-in-javascript/section3_page-0010.jpg)

</details>
