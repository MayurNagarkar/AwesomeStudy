---
id: 22-conditional-rendering-with-ternaries-in-react
title: "Conditional Rendering With Ternaries in React"
sidebar_label: "Conditional Rendering With Ternaries in React"
sidebar_position: 22
slug: /react/section4/components-props-and-jsx/22-conditional-rendering-with-ternaries-in-react
description: "Conditional Rendering With Ternaries in React"
last_update:
  date: 2026-12-19
---

# Conditional Rendering With Ternaries in React

## [48] Conditional Rendering With Ternaries

```jsx
function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;

  return (
    <main className='menu'>
      <h2>Our Menu</h2>

      {numPizzas > 0 ? (
        <ul className='pizzas'>
          {pizzas.map((pizza) => <Pizza pizzaObj={pizza} key={pizza.name}/>)}
        </ul>
      ) : <p>We're still working oj=n our menu. Please come back later</p>}

    </main>
  )
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 20;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className='footer'>
      {isOpen ? (
        <div className='order'>
          <p>We're open until {closeHour}:00. Come visit us or order online</p>
          <button className='btn'>Order</button>
        </div>
      ) : <p>We're happy to welcome between {openHour}:00 and {closeHour}:00.</p>}
    </footer>
  )
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Conditional Rendering With Ternaries in React](/img/react/section4/components-props-and-jsx/22-conditional-rendering-with-ternaries-in-react/section4_page-0022.jpg)

</details>
