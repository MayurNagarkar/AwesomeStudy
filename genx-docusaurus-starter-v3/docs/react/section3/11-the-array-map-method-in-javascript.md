---
id: 11-the-array-map-method-in-javascript
title: "The Array map Method in JavaScript"
sidebar_label: "The Array map Method in JavaScript"
sidebar_position: 11
slug: /react/section3/11-the-array-map-method-in-javascript
description: "The Array map Method in JavaScript"
last_update:
  date: 2026-12-19
---

# The Array map Method in JavaScript

## [25] The Array `map()` Method (Do not mutate the array)

`// return new array with some operation applied to the array`

```js
const books = getBooks();

const x = [1,2,3,4,5].map(el => el * 2);
console.log(x);
// [2,4,6,8,10]

const titles = books.map(book => book.title);
console.log(titles);
// [ 'The Lord of the Rings', 'The Cyberiad', 'Dune', 'Harry Potter and the Philosopher\'s Stone', 'A Game of Thrones' ]

const essentialData1 = books.map((book) => {
    return {
        title: book.title,
        author: book.author,
    }
});

const essentialData2 = books.map((book) =>
({
    title: book.title,
    author: book.author,
    reviewsCount: getTotalReviewCount(book),
})
);
console.log(essentialData2);
/*
[
    {
        author: "J. R. R. Tolkien",
        reviewsCount: 13869,
        title: "The Lord of the Rings"
    },
    {
        author: "Stanislaw Lem",
        reviewsCount: 812,
        title: "The Cyberiad"
    },
    ...
]
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![The Array map Method in JavaScript](/img/react/section3/essential-javascript/11-the-array-map-method-in-javascript/section3_page-0011.jpg)

</details>
