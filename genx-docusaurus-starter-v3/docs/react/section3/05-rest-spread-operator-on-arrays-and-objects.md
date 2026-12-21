---
id: 05-rest-spread-operator-on-arrays-and-objects
title: "Rest/Spread Operator on Arrays and Objects"
sidebar_label: "Rest/Spread Operator on Arrays and Objects"
sidebar_position: 5
slug: /react/section3/05-rest-spread-operator-on-arrays-and-objects
description: "Rest/Spread Operator on Arrays and Objects"
last_update:
  date: 2026-12-19
---

# Rest/Spread Operator on Arrays and Objects

## [19b] Rest/Spread Operator

*(apply on right side variable expression(values))*

```js
// Spread operator (used on arrays and objects)

// Array
const newGenres1 = [genres, 'epic fantasy']
console.log(newGenres1);
// [ ['science fiction', 'humor', 'speculative fiction', 'short stories'], 'fantasy', 'epic fantasy' ]

const newGenres2 = [...genres, 'epic fantasy']
console.log(newGenres2);
// [ 'science fiction', 'humor', 'speculative fiction', 'short stories', 'fantasy', 'epic fantasy' ]

// Object
const updatedBook1 = {book, moviepublicationDate: "2081-12-19"}
console.log(updatedBook1);
/*
{
  book: {
    id: 2,
    title: 'The Cyberiad',
    ...
  },
  moviepublicationDate: '2081-12-19'
}
*/

const updatedBook2 = {...book, moviepublicationDate: "2081-12-19"}
console.log(updatedBook2);
/*
{
  id: 2,
  title: 'The Cyberiad',
  ...
  moviepublicationDate: '2081-12-19'
}
*/

// override property
const updatedBook3 = {...book, pages: 1218}
console.log(updatedBook3);
/*
{
  id: 2,
  ...
  pages: 1218,
}
*/

const updatedBook4 = {pages: 1218, ...book}
console.log(updatedBook4);
/*
{
  pages: 295,
  id: 2,
  title: 'The Cyberiad',
}
*/
```

---

<details className="accr">
<summary>Source Image</summary>

![Rest/Spread Operator on Arrays and Objects](/img/react/section3/essential-javascript/05-rest-spread-operator-on-arrays-and-objects/section3_page-0005.jpg)

</details>
