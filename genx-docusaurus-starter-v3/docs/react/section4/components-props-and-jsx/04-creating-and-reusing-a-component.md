---
id: 04-creating-and-reusing-a-component
title: "Creating And Reusing a Component"
sidebar_label: "Creating And Reusing a Component"
sidebar_position: 4
slug: /react/section4/components-props-and-jsx/04-creating-and-reusing-a-component
description: "Creating And Reusing a Component"
last_update:
  date: 2026-12-19
---

# Creating And Reusing a Component

## [36] Creating And Reusing a Component

```jsx title="src/index.js"
// Using function we create a Component
import React from 'react';
import ReactDOM from 'react-dom/client';

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div>
      <h1>Hello React!</h1>
      <Pizza />
      <Pizza />
    </div>
  );
}

function Pizza() {
  return (
    <div>
      <!-- Missing figure img tag removed for MDX build safety --></img>
      <h2>Pizza Spinaci</h2>
      <p>Tomato, mozarella, spinach, and ricotta cheese</p>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);
```

---

<details className="accr">
<summary>Source Image</summary>

![Creating And Reusing a Component](/img/react/section4/components-props-and-jsx/04-creating-and-reusing-a-component/section4_page-0004.jpg)

</details>
