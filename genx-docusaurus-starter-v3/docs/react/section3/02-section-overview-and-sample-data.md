---
id: 02-section-overview-and-sample-data
title: "Section Overview and Sample Data"
sidebar_label: "Section Overview and Sample Data"
sidebar_position: 2
slug: /react/section3/02-section-overview-and-sample-data
description: "Section Overview and Sample Data"
last_update:
  date: 2026-12-19
---

# Section Overview and Sample Data

## [17] Section Overview

- Destructuring, spread operator, template literals, ternaries
- Map, filter, reduce, sort
- Promises
- Async/await

```js
const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  }
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Section Overview and Sample Data](/img/react/section3/essential-javascript/02-section-overview-and-sample-data/section3_page-0002.jpg)

</details>
