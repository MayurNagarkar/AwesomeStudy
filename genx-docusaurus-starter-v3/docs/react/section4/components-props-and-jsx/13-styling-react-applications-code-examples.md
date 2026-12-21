---
id: 13-styling-react-applications-code-examples
title: "Styling React Applications Code Examples"
sidebar_label: "Styling React Applications Code Examples"
sidebar_position: 13
slug: /react/section4/components-props-and-jsx/13-styling-react-applications-code-examples
description: "Styling React Applications Code Examples"
last_update:
  date: 2026-12-19
---

# Styling React Applications Code Examples

## [41] Styling React Applications

```javascript
// Inline style
function Header() {
  const style = {color: "red", fontSize: '48px', textTransform: 'uppercase'}
  return (
    <h1 style={style}>Fast React Pizza Co.</h1>
  )
}
```

```javascript
// External style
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
  )
}

function Pizza() {
  return (
    <div>
      <!-- Missing figure img tag removed for MDX build safety -->
      <h3>Pizza Spinaci</h3>
      <p>Tomato, nozarella, spinach, and ricotta cheese</p>
    </div>
  )
}

function Header() {
  const style = {fontSize: '48px', textTransform: 'uppercase'}
  return (
    <header className='header'>
      <h1 style={style}>Fast React Pizza Co.</h1>
    </header>
  )
}

function Menu() {
  return (
    <main className='menu'>
      <h2>Our Menu</h2>
      <Pizza/>
      <Pizza/>
      <Pizza/>
    </main>
  )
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

![Styling React Applications Code Examples](/img/react/section4/components-props-and-jsx/13-styling-react-applications-code-examples/section4_page-0013.jpg)

</details>
