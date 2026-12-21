---
id: 24-extracting-jsx-into-a-new-component
title: "Extracting JSX Into a New Component"
sidebar_label: "Extracting JSX Into a New Component"
sidebar_position: 24
slug: /react/section4/components-props-and-jsx/24-extracting-jsx-into-a-new-component
description: "Extracting JSX Into a New Component"
last_update:
  date: 2026-12-19
---

# Extracting JSX Into a New Component

## [50] Extracting JSX Into a New Component

```jsx
function Footer() {
  const hour = new Date().getHours();
  const openHour = 20;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  return (
    <footer className='footer'>
      {isOpen ? (
        <Order closeHour={closeHour}/>
      ) : <p>We're happy to welcome between {openHour}:00 and {closeHour}:00.</p>}
    </footer>
  )
}

function Order(props) {
  return (
    <div className='order'>
      <p>We're open until {props.closeHour}:00. Come visit us or order online</p>
      <button className='btn'>Order</button>
    </div>
  )
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Extracting JSX Into a New Component](/img/react/section4/components-props-and-jsx/24-extracting-jsx-into-a-new-component/section4_page-0024.jpg)

</details>
