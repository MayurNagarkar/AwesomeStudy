---
id: 03-react-project-structure-in-codesandbox
title: "React Project Structure in CodeSandbox"
sidebar_label: "React Project Structure in CodeSandbox"
sidebar_position: 3
slug: /react/section1/welcome/03-react-project-structure-in-codesandbox
description: "React Project Structure in CodeSandbox"
last_update:
  date: 2026-12-19
---

# React Project Structure in CodeSandbox

## React Project Structure in CodeSandbox

This page illustrates a standard React project template inside CodeSandbox, showing the directory structure and code for `index.html`, `index.js`, and `App.js`.

### 1. HTML Template

```html title="public > index.html"
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
  <meta name="theme-color" content="#000000">

  <link rel="manifest" href="%PUBLIC_URL%/manifest.json">
  <link rel="shortcut icon" href="%PUBLIC_URL%/favicon.ico">

  <title>React App</title>
</head>

<body>
  <noscript>
    You need to enable JavaScript to run this app.
  </noscript>
  <div id="root"></div>
</body>

</html>
```

### 2. JavaScript Entry Point

```js title="src > index.js"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

### 3. Main App Component

```js title="src > App.js"
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
    </div>
  );
}
```

---

<details className="accr">
<summary>Source Image</summary>

![React Project Structure in CodeSandbox](/img/react/section1/welcome/03-react-project-structure-in-codesandbox/section1_page-0003.jpg)

</details>
