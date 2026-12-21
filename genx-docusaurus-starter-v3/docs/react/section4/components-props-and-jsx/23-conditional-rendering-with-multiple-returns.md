---
id: 23-conditional-rendering-with-multiple-returns
title: "Conditional Rendering With Multiple Returns"
sidebar_label: "Conditional Rendering With Multiple Returns"
sidebar_position: 23
slug: /react/section4/components-props-and-jsx/23-conditional-rendering-with-multiple-returns
description: "Conditional Rendering With Multiple Returns"
last_update:
  date: 2026-12-19
---

# Conditional Rendering With Multiple Returns

## Conditional Rendering With Multiple Returns

```jsx
function Pizza(props) {
  if (props.pizzaObj.soldOut) return null;

  return (
    <li className='pizza'>
      <img src={props.pizzaObj.photoName} alt={props.pizzaObj.name}></img>
      <div>
        <h3>{props.pizzaObj.name}</h3>
        <p>{props.pizzaObj.ingredients}</p>
        <span>{props.pizzaObj.price}</span>
      </div>
    </li>
  )
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Conditional Rendering With Multiple Returns](/img/react/section4/components-props-and-jsx/23-conditional-rendering-with-multiple-returns/section4_page-0023.jpg)

</details>
