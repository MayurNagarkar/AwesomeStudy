---
id: 07-understanding-createelement-and-jsx-conversion
title: "Understanding createElement and JSX Conversion"
sidebar_label: "Understanding createElement and JSX Conversion"
sidebar_position: 7
slug: /react/section4/components-props-and-jsx/07-understanding-createelement-and-jsx-conversion
description: "Understanding createElement and JSX Conversion"
last_update:
  date: 2026-12-19
---

# Understanding createElement and JSX Conversion

## createElement vs JSX

`createElement` creates a React element. It is an alternative to writing JSX.

```javascript
const element = createElement(typeName, props, ...children)

const element = createElement(HTMLTagName, HTMLTagValues, ...children)
```

:::note
- Each JSX element is converted to a `React.createElement` function call.
- We could use React without JSX.
:::

<!-- Missing figure asset: Babel JSX transformation flow -->

---

<details className="accr">
<summary>Source Image</summary>

![Understanding createElement and JSX Conversion](/img/react/section4/components-props-and-jsx/07-understanding-createelement-and-jsx-conversion/section4_page-0007.jpg)

</details>
