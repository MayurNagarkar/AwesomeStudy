---
id: 14-passing-and-receiving-props-in-react
title: "Passing and Receiving Props in React"
sidebar_label: "Passing and Receiving Props in React"
sidebar_position: 14
slug: /react/section4/components-props-and-jsx/14-passing-and-receiving-props-in-react
description: "Passing and Receiving Props in React"
last_update:
  date: 2026-12-19
---

# Passing and Receiving Props in React

## [42] Passing and Receiving Props

**Passing data**
- **from Parent:** `function Menu(){<Pizza var1=val1 />}`, `function App(){...}`
- **to Child:** `function Pizza(props)`
- **component using props**

`props` can be: string, variable, number, array, object, setterMethod, function

```jsx title="src/index.js"
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App() {
  return (
    <div className='container'>
      <Header/>
      <Menu/>
      <Footer/>
    </div>
  );
}

function Header() {
  const style = {fontSize: '48px', textTransform: 'uppercase'}
  return (
    <header className='header'>
      <h1 style={style}>Fast React Pizza Co.</h1>
    </header>
  );
}

function Menu() {
  return (
    <main className='menu'>
      <h2>Our Menu</h2>
      <Pizza 
        name='Pizza Spinaci'
        ingredients='Tomato, mozarella, spinach, and ricotta cheese'
        photoName='pizzas/spinaci.jpg'
        // price="10"
        price={10}
      />
      <Pizza
        name='Pizza Funghi'
        ingredients='Tomato, mushrooms'
        price={12}
        photoName='pizzas/funghi.jpg'
      />
    </main>
  );
}

function Pizza(props) {
  console.log(props);
  /*
  {
    "name": "Pizza Spinaci",
    "ingredients": "Tomato, mozarella, spinach, and ricotta cheese",
    "photoName": "pizzas/spinaci.jpg",
    "price": "10"
  }
  */

  return (
    <div className='pizza'>
      <img src={props.photoName} alt={props.name}/>
      <div>
        <h3>{props.name}</h3>
        <p>{props.ingredients}</p>
        <span>{props.price + 3}</span>
      </div>
    </div>
  );
}

function Footer() {
  return <footer className='footer'>{new Date().toLocaleTimeString()}. We're currently open!</footer>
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

![Passing and Receiving Props in React](/img/react/section4/components-props-and-jsx/14-passing-and-receiving-props-in-react/section4_page-0014.jpg)

</details>
