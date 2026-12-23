---
id: 03-react-component-reusability-example
title: "React Component Reusability Example"
sidebar_label: "React Component Reusability Example"
sidebar_position: 3
slug: /react/section4/components-props-and-jsx/03-react-component-reusability-example
description: "React Component Reusability Example"
last_update:
  date: 2026-12-19
---

## React Component Reusability Example

```jsx title="src/App.js"
import "./styles.css";

function WelcomeMessage(name) {
  return <h1>Hello, {name}!</h1>;
}

export default function App() {
  return (
    <div>
      {WelcomeMessage("Alice")}
      {WelcomeMessage("Bob")}
    </div>
  );
}
```

![Browser Preview](/img/react/section4/components-props-and-jsx/03-react-component-reusability-example/section4_page-0003-fig-01.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![React Component Reusability Example](/img/react/section4/components-props-and-jsx/03-react-component-reusability-example/section4_page-0003.jpg)

</details>
