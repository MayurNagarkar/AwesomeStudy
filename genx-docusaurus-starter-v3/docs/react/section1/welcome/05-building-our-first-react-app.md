---
id: 05-building-our-first-react-app
title: "Building Our First React App"
sidebar_label: "Building Our First React App"
sidebar_position: 5
slug: /react/section1/welcome/05-building-our-first-react-app
description: "Building Our First React App"
last_update:
  date: 2026-12-19
---

# Building Our First React App

## Building Our First React App!

```jsx title="App.jsx"
/*
=> props is like parameter to a function
=> props is a object and <Message countVar={count}/>
now countVar becomes props property
*/

import { useEffect, useState } from "react";

export default function App() {
  const [advice, setAdvice] = useState("");
  const [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch('https://api.adviceslip.com/advice');
    const data = await res.json();
    setAdvice(data.slip.advice);
    setCount((c) => c + 1);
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
      <Message count={count}/>
    </div>
  );
}
```

---

```jsx title="Message.jsx"
/*
function Message(count) {
  return (
    <p>Counter: {count}</p>
  );
}
*/

function Message(props) {
  return (
    <p>Counter: {props.count}</p>
  );
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Building Our First React App](/img/react/section1/welcome/05-building-our-first-react-app/section1_page-0005.jpg)

</details>
