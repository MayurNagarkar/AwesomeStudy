---
id: 08-arrow-functions-in-javascript
title: "Arrow Functions in JavaScript"
sidebar_label: "Arrow Functions in JavaScript"
sidebar_position: 8
slug: /react/section3/08-arrow-functions-in-javascript
description: "Arrow Functions in JavaScript"
last_update:
  date: 2026-12-19
---

# Arrow Functions in JavaScript

## [22] Arrow Functions

// New way of writing fucntion

```js
function getYear(str) {
    return str.split("-")[0];
}

console.log(getYear(publicationDate));
// 1965

const getYr = (str) => str.split("-")[0];
console.log(getYr(publicationDate));
// 1965
```

---

<details className="accr">
<summary>Source Image</summary>

![Arrow Functions in JavaScript](/img/react/section3/essential-javascript/08-arrow-functions-in-javascript/section3_page-0008.jpg)

</details>
