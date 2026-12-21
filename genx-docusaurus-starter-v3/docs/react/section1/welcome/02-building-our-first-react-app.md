---
id: 02-building-our-first-react-app
title: "Building Our First React App"
sidebar_label: "Building Our First React App"
sidebar_position: 2
slug: /react/section1/welcome/02-building-our-first-react-app
description: "Building Our First React App"
last_update:
  date: 2026-12-19
---

# Building Our First React App

## [2] Building Our First React App!

- First React App in **codesandbox.io**
- Open `react.new` in a browser tab

### Project Structure

```text title="Folder Structure"
- public
  - index.html
- src
  - App.js
  - index.js
  - style.css
- package.json
```

### Basic Component Structure

```jsx title="App.js"
// App.js
function App() {
  return (JSX_CODE);
}
```

### Exporting and Rendering JSX

```jsx title="App.js"
/*
export is added to App function because
we are importing it in index.js file like
ex:
//index.js
import App from "./App";

*/
export default function App() {
  return (
    <div>
      <h1>Hello World</h1>
      <button>Get advice</button>
    </div>
  );
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Building Our First React App](/img/react/section1/welcome/02-building-our-first-react-app/section1_page-0002.jpg)

</details>
