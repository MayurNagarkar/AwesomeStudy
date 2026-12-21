---
id: 03-destructuring-objects-and-arrays
title: "Destructuring Objects and Arrays"
sidebar_label: "Destructuring Objects and Arrays"
sidebar_position: 3
slug: /react/section3/03-destructuring-objects-and-arrays
description: "Destructuring Objects and Arrays"
last_update:
  date: 2026-12-19
---

# Destructuring Objects and Arrays

## [18] Destructuring Objects and Arrays

```js
// Object Destructuring
const user = { name: 'Alice', age: 25 };
const { name, age } = user;
// name = 'Alice', age = 25

// Array Destructuring
const colors = ['red', 'green', 'blue'];
const [firstColor, secondColor] = colors;
// firstColor = 'red'
```

---

```js
const book = getBook(2);

// const title = book.title;
// const author = book.author;
const { title, author, dummy } = book;
console.log(author, title, dummy);
// ['Stanislaw Lem', 'The Cyberiad', undefined]

const { pages, publicationDate, genres } = book;
console.log(pages, publicationDate, genres);
// [295, '1965-01-01', ['science fiction', 'humor', 'speculative
fiction', 'short stories', 'fantasy']]

const primaryGenre = genres[0];
const secondaryGenre = genres[1];
console.log(primaryGenre, secondaryGenre);
// [ 'science fiction', 'humor' ]

const [priGenre, secGenre] = genres;
console.log(priGenre, secGenre);
// [ 'science fiction', 'humor' ]
// [ genres[0], genres[1] ]
```

---

<details className="accr">
<summary>Source Image</summary>

![Destructuring Objects and Arrays](/img/react/section3/essential-javascript/03-destructuring-objects-and-arrays/section3_page-0003.jpg)

</details>
