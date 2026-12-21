---
id: 19-differences-between-jsx-and-html
title: "Differences Between JSX and HTML"
sidebar_label: "Differences Between JSX and HTML"
sidebar_position: 19
slug: /react/section4/components-props-and-jsx/19-differences-between-jsx-and-html
description: "Differences Between JSX and HTML"
last_update:
  date: 2026-12-19
---

# Differences Between JSX and HTML

## Differences Between JSX and HTML

- `className` instead of HTML's `class`
- `htmlFor` instead of HTML's `for`
- Every tag needs to be **closed**. Examples: `<img />` or `<br />`
- All event handlers and other properties need to be **camelCased**. Examples: `onClick` or `onMouseOver`
- **Exception:** `aria-*` and `data-*` are written with dashes like in HTML
- CSS inline styles are written like this: `{{<style>}}` (to reference a variable, and then an object)
- CSS property names are also **camelCased**
- Comments need to be in `{}` (because they are JS)

---

<details className="accr">
<summary>Source Image</summary>

![Differences Between JSX and HTML](/img/react/section4/components-props-and-jsx/19-differences-between-jsx-and-html/section4_page-0019.jpg)

</details>
