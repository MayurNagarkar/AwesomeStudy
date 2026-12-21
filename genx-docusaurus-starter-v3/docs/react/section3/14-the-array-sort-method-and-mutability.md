---
id: 14-the-array-sort-method-and-mutability
title: "The Array sort Method and Mutability"
sidebar_label: "The Array sort Method and Mutability"
sidebar_position: 14
slug: /react/section3/14-the-array-sort-method-and-mutability
description: "The Array sort Method and Mutability"
last_update:
  date: 2026-12-19
---

# The Array sort Method and Mutability

## [28] The Array sort Method (muted the orignal array)

```js
// sort an array

const arr = [3, 7, 1, 9, 6];
// const sorted = arr.sort((a, b) => b - a);
// const sorted = arr.sort((a, b) => a - b);
// console.log(sorted);
// [ 1, 3, 6, 7, 9 ]
// console.log(arr);
// [ 1, 3, 6, 7, 9 ]

const sortedNewWithoutMutateOriganl = arr.slice().sort((a, b) => a - b);
console.log(sortedNewWithoutMutateOriganl);
// [ 1, 3, 6, 7, 9 ]
console.log(arr);
// [ 3, 7, 1, 9, 6 ]

const sortedByPages = books.slice().sort((a, b) => b.pages - a.pages).map((book) =>
book.title);
console.log(sortedByPages);
// ['The Lord of the Rings', 'A Game of Thrones', 'Dune', 'The Cyberiad', 'Harry
Potter and the Philosopher\'s Stone']
```

:::note
The native `Array.prototype.sort()` method mutates the original array in place. To avoid mutating the original array, you can create a shallow copy first using `.slice()` before sorting.
:::

---

<details className="accr">
<summary>Source Image</summary>

![The Array sort Method and Mutability](/img/react/section3/essential-javascript/14-the-array-sort-method-and-mutability/section3_page-0014.jpg)

</details>
