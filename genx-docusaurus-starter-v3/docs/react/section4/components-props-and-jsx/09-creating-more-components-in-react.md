---
id: 09-creating-more-components-in-react
title: "Creating More Components in React"
sidebar_label: "Creating More Components in React"
sidebar_position: 9
slug: /react/section4/components-props-and-jsx/09-creating-more-components-in-react
description: "Creating More Components in React"
last_update:
  date: 2026-12-19
---

# Creating More Components in React

## [38] Creating More Components

```jsx title="src/index.js"
import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return (
    <div>
      <Header/>
      <Menu/>
      <Footer/>
    </div>
  )
}

function Pizza() {
  return (
    <div>
      <!-- Missing figure img tag removed for MDX build safety --></img>
      <h2>Pizza Spinaci</h2>
      <p>Tomato, mozarella, spinach, and ricotta cheese</p>
    </div>
  )
}

function Header() {
  return (
    <h1>Fast React Pizza Co.</h1>
  )
}

function Menu() {
  return <div>
    <h2>Our Menu</h2>
    <Pizza/>
    <Pizza/>
    <Pizza/>
  </div>
}

function Footer() {
  return <footer>{new Date().toLocaleTimeString()}. We're currently open!</footer>
  // return React.createElement('footer', null, "We're currently open!")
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

![Creating More Components in React](/img/react/section4/components-props-and-jsx/09-creating-more-components-in-react/section4_page-0009.jpg)

</details>
