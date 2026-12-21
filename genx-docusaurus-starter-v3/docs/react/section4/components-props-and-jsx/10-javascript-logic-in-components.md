---
id: 10-javascript-logic-in-components
title: "JavaScript Logic in Components"
sidebar_label: "JavaScript Logic in Components"
sidebar_position: 10
slug: /react/section4/components-props-and-jsx/10-javascript-logic-in-components
description: "JavaScript Logic in Components"
last_update:
  date: 2026-12-19
---

# JavaScript Logic in Components

## JavaScript Logic in Components

```javascript
function Footer() {
  const hour = new Date().getHours();
  const openHour = 8;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  if (isOpen)
    alert("We're currently open!");
  else
    alert("Sorry we're closed");

  return <footer>{new Date().toLocaleTimeString()}. We're currently open!</footer>
}
```

---

<details className="accr">
<summary>Source Image</summary>

![JavaScript Logic in Components](/img/react/section4/components-props-and-jsx/10-javascript-logic-in-components/section4_page-0010.jpg)

</details>
