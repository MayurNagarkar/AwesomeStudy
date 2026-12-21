---
id: 12-the-array-filter-method-in-javascript
title: "The Array filter Method in JavaScript"
sidebar_label: "The Array filter Method in JavaScript"
sidebar_position: 12
slug: /react/section3/12-the-array-filter-method-in-javascript
description: "The Array filter Method in JavaScript"
last_update:
  date: 2026-12-19
---

# The Array filter Method in JavaScript

## [26] The Array filter() Method (Do not muted the array)

`filter()` allows you to extract elements from an array based on a specific condition without mutating the original array.

```js
// filter out some elements based on some condition

const longBooks1 = books.filter(book => book.pages > 500)
console.log(longBooks1);
// books with id 1, 3, 5

const longBooks2 = books.filter(book => book.pages > 500).filter(book =>
book.hasMovieAdaptation)
// books with id 1, 3, 5

const adventureBooks = books.filter(book =>
book.genres.includes("adventure")).map(book => book.title);
console.log(adventureBooks);
// ['The Lord of the Rings', 'Dune', 'Harry Potter and the Philosopher\'s
Stone']
```

:::tip Immutable Operations
Just like `map()`, `filter()` returns a brand new array instead of modifying (mutating) the original array, making it safe for functional programming patterns and method chaining.
:::

---

<details className="accr">
<summary>Source Image</summary>

![The Array filter Method in JavaScript](/img/react/section3/essential-javascript/12-the-array-filter-method-in-javascript/section3_page-0012.jpg)

</details>
