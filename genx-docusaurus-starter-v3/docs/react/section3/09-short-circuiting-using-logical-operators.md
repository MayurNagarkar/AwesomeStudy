---
id: 09-short-circuiting-using-logical-operators
title: "Short-Circuiting using Logical Operators: &&, ||, ??"
sidebar_label: "Short-Circuiting using Logical Operators: &&, ||, ??"
sidebar_position: 9
slug: /react/section3/09-short-circuiting-using-logical-operators
description: "Short-Circuiting using Logical Operators: &&, ||, ??"
last_update:
  date: 2026-12-19
---

# Short-Circuiting using Logical Operators: &&, ||, ??

## [23] Short-Circuiting using Logical Operators: &&, ||, ??

---

### Using `&&` (Logical AND)

- `&&` short-circuits when the first value is `false` and returns that first value.
- `&&` acts like an `if` condition.

```js
console.log(true && 'Some string');
// Some string

// return first value means not even look at second value
console.log(false && 'Some string');
// false

// falsy: 0, '', null, undefined
console.log('jonas' && 'Some string');
// Some string
console.log(0 && 'Some string');
// 0
```

---

### Using `||` (Logical OR)

- `||` short-circuits when the first value is `true` and returns that first value.

```js
console.log(true || 'Some string');
// true

console.log(false || 'Some string');
// Some string

const {translations, reviews} = book;
const spanishTranslations = translations.spanish || "NOT TRANSLATED"
console.log(spanishTranslations);
// NOT TRANSLATED

console.log(reviews.librarything.reviewsCount);
// 0 (integer >= 0)

// 0
const countWrong = reviews.librarything.reviewsCount || "no data"
console.log(countWrong);
// no data

// reviews.librarything.reviewsCount = 123
console.log(countWrong);
// 123
```

---

### Using `??` (Nullish Coalescing Operator)

- `??` returns the second value when the first value is `null` or `undefined` (ignoring other falsy values like `0` or `''`).

```js
const count = reviews.librarything.reviewsCount ?? "no data"
console.log(count);
// 0
```

---

<details className="accr">
<summary>Source Image</summary>

![Short-Circuiting using Logical Operators: &&, ||, ??](/img/react/section3/essential-javascript/09-short-circuiting-using-logical-operators/section3_page-0009.jpg)

</details>
