---
id: 25-destructuring-props-in-react-components
title: "Destructuring Props in React Components"
sidebar_label: "Destructuring Props in React Components"
sidebar_position: 25
slug: /react/section4/components-props-and-jsx/25-destructuring-props-in-react-components
description: "Destructuring Props in React Components"
last_update:
  date: 2026-12-19
---

# Destructuring Props in React Components

## [51] Destructuring Props

```jsx title="Menu.jsx"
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
      ) : <p>We're still working on our menu. Please come back later</p>}

    </main>
  )
}

function Pizza({pizzaObj}) {
  if (pizzaObj.soldOut) return null;

  return (
    <li className='pizza'>
      <img src={pizzaObj.photoName} alt={pizzaObj.name}></img>
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.price}</span>
      </div>
    </li>
  )
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 10;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className='footer'>
      {isOpen ? (
        <Order closeHour={closeHour} openHour={openHour}/>
      ) : <p>We're happy to welcome between {openHour}:00 and {closeHour}:00.</p>}
    </footer>
  )
}

function Order({closeHour, openHour, test}) {
  return (
    <div className='order'>
      <p>We're open from {openHour}:00 to {closeHour}:00. Come visit us or order online. {test}</p>
      <button className='btn'>Order</button>
    </div>
  )
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Destructuring Props in React Components](/img/react/section4/components-props-and-jsx/25-destructuring-props-in-react-components/section4_page-0025.jpg)

</details>
