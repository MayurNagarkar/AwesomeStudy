---
id: 02-jsx-expressions-and-attributes-in-react
title: "JSX Expressions and Attributes in React"
sidebar_label: "JSX Expressions and Attributes in React"
sidebar_position: 2
slug: /react/section4/components-props-and-jsx/02-jsx-expressions-and-attributes-in-react
description: "JSX Expressions and Attributes in React"
last_update:
  date: 2026-12-19
---

## JSX Expressions and Attributes in React

```jsx title="src/App.js"
import "./styles.css";

// 1. You can embed any valid JavaScript expression inside
// curly braces {} in JSX.
// 2. JSX attributes use camelCase syntax.

export default function App() {
  const name = "Alice";
  const buttonLabel = "Click me";

  return (
    <div className="App">
      <h1>Hello, {name}</h1>

      <button style={{ backgroundColor: "green", color: "white" }}>
        {buttonLabel}
      </button>

      <button
        onClick={() => {
          alert("Button Clicked");
        }}
      >
        Alert me
      </button>

      <br />

      {1 + 1}
    </div>
  );
}
```

![Output Preview](/img/react/section4/components-props-and-jsx/02-jsx-expressions-and-attributes-in-react/section4_page-0002-fig-01.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![JSX Expressions and Attributes in React](/img/react/section4/components-props-and-jsx/02-jsx-expressions-and-attributes-in-react/section4_page-0002.jpg)

</details>
