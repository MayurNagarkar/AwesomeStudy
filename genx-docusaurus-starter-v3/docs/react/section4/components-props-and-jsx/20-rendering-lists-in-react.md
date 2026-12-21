---
id: 20-rendering-lists-in-react
title: "Rendering Lists in React"
sidebar_label: "Rendering Lists in React"
sidebar_position: 20
slug: /react/section4/components-props-and-jsx/20-rendering-lists-in-react
description: "Rendering Lists in React"
last_update:
  date: 2026-12-19
---

# Rendering Lists in React

## [46] Rendering Lists

```jsx
function Menu() {
  return (
    <main className='menu'>
      <h2>Our Menu</h2>

      <ul className='pizzas'>
        {pizzaData.map((pizza) => <Pizza pizzaObj={pizza} key={pizza.name}/>)}
      </ul>

      {/* <Pizza
        name='Pizza Spinaci'
        ingredients='Tomato, mozarella, spinach, and ricotta cheese'
        photoName='pizzas/spinaci.jpg'
        price={10}
      /> */}

    </main>
  )
}

function Pizza(props) {
  console.log(props);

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

![Rendering Lists in React](/img/react/section4/components-props-and-jsx/20-rendering-lists-in-react/section4_page-0020.jpg)

</details>
