---
id: 26-setting-classes-and-text-conditionally
title: "Setting Classes and Text Conditionally"
sidebar_label: "Setting Classes and Text Conditionally"
sidebar_position: 26
slug: /react/section4/components-props-and-jsx/26-setting-classes-and-text-conditionally
description: "Setting Classes and Text Conditionally"
last_update:
  date: 2026-12-19
---

# Setting Classes and Text Conditionally

## [53] Setting Classes and Text Conditionally

```jsx
function Pizza({pizzaObj}) {
  return (
    <li className={`pizza ${pizzaObj.soldOut ? 'sold-out' : ''}`}>
      <img src={pizzaObj.photoName} alt={pizzaObj.name}></img>
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? 'SOLD OUT' : pizzaObj.price}</span>
      </div>
    </li>
  )
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Setting Classes and Text Conditionally](/img/react/section4/components-props-and-jsx/26-setting-classes-and-text-conditionally/section4_page-0026.jpg)

</details>
