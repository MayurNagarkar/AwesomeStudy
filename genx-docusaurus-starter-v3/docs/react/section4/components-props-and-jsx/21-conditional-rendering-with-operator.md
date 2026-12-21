---
id: 21-conditional-rendering-with-operator
title: "Conditional Rendering With && Operator"
sidebar_label: "Conditional Rendering With && Operator"
sidebar_position: 21
slug: /react/section4/components-props-and-jsx/21-conditional-rendering-with-operator
description: "Conditional Rendering With && Operator"
last_update:
  date: 2026-12-19
---

# Conditional Rendering With && Operator

## [47] Conditional Rendering With &&

```jsx
function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzas.length;

  return (
    <main className='menu'>
      <h2>Our Menu</h2>

      {numPizzas > 0 && (
        <ul className='pizzas'>
          {pizzas.map((pizza) => <Pizza pizzaObj={pizza} key={pizza.name}/>)}
        </ul>
      )}

    </main>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 9;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className='footer'>
      {isOpen && (
        <div className='order'>
          <p>We're open until {closeHour}:00. Come visit us or order online</p>
          <button className='btn'>Order</button>
        </div>
      )}
    </footer>
  );
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Conditional Rendering With && Operator](/img/react/section4/components-props-and-jsx/21-conditional-rendering-with-operator/section4_page-0021.jpg)

</details>
