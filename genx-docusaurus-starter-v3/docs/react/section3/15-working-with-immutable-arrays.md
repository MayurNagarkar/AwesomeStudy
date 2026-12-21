---
id: 15-working-with-immutable-arrays
title: "Working With Immutable Arrays"
sidebar_label: "Working With Immutable Arrays"
sidebar_position: 15
slug: /react/section3/15-working-with-immutable-arrays
description: "Working With Immutable Arrays"
last_update:
  date: 2026-12-19
---

# Working With Immutable Arrays

## [29] Working With Immutable Arrays

*Add, update, delete elements without updating original array*

### 1. Add book object to array

```js
const newBook = {
  id: 6,
  titles: "Harry Potter and the Chamber of Secrets",
  author: "J. K. Rowling",
};

// using Rest operator
const booksAfterAdd = [...books, newBook];
console.log(booksAfterAdd);
/*
[
  {id: 1, ...},
  {id: 2, ...},
  {id: 3, ...},
  {id: 4, ...},
  {id: 5, ...},
  {id: 6, ...},
]
*/
```

---

### 2. Delete book object from array

```js
const booksAfterDelete = booksAfterAdd.filter(book => book.id !== 3);
console.log(booksAfterDelete);
/*
[
  {id: 1, ...},
  {id: 2, ...},
  {id: 4, ...},
  {id: 5, ...},
  {id: 6, ...},
]
*/
```

---

### 3. Update book object in the array

```js
const booksAfterUpdate = booksAfterDelete.map(book => book.id === 1 ? {...book,
  pages:1210} : book)
console.log(booksAfterUpdate);
/*
[
  {id: 1, pages:1210, ...},
  {id: 2, ...},
  {id: 4, ...},
  {id: 5, ...},
  {id: 6, ...},
]
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Working With Immutable Arrays](/img/react/section3/essential-javascript/15-working-with-immutable-arrays/section3_page-0015.jpg)

</details>
