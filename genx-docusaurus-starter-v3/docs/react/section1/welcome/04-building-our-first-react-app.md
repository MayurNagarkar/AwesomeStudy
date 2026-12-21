---
id: 04-building-our-first-react-app
title: "Building Our First React App"
sidebar_label: "Building Our First React App"
sidebar_position: 4
slug: /react/section1/welcome/04-building-our-first-react-app
description: "Building Our First React App"
last_update:
  date: 2026-12-19
---

# Building Our First React App

## Building Our First React App!

:::note[Key Takeaways]
- **Function call**: `onClick={getAdvice}`
- **Dynamic UI updates**: Whenever we need something to change (dynamic) in the user interface, we change the state.
- **State destructuring**: `useState("")` returns an array, which we destructure as `[valueOfStateVariableName, setterMethodName]`.
- **Initial values**: `useState(0)` sets the initial value to `0`, and `useState("")` sets the initial value to `""`.
:::

```jsx title="App.jsx"
/*
=> function call =>  onClick={getAdvice}

=> Whenever we need something to change(dynamic)
   in user interface then we change the state

=> useState("") function returns array and
   we destructure it in [valueOfStateVariableName, setterMethodName]

=> useState(0) here intial value is 0 and
   useState("") here intial value is ""
*/

import { useEffect, useState } from "react";

export default function App() {
  const [advice, setAdvice] = useState("");
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch('https://api.adviceslip.com/advice');
    const data = await res.json();
    setAdvice(data.slip.advice); // const advice = data.slip.advice
    setCount((c) => c + 1); // const count = (c) => c + 1
  }

  /**
   * Here, to execute it at start(page load)
   */
  useEffect(function(){
    getAdvice();
  }, []);

  return (
    <div>
      <h1>{advice}</h1>
      <button onClick={getAdvice}>Get advice</button>
      <p>Count: {count}</p>
    </div>
  );
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Building Our First React App](/img/react/section1/welcome/04-building-our-first-react-app/section1_page-0004.jpg)

</details>
