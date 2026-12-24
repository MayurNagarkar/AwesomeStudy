---
id: 04-what-is-ioc
title: "What is IOC?"
sidebar_label: "What is IOC?"
sidebar_position: 5
slug: /spring-codingninja/section1/04-what-is-ioc
description: "What is IOC?"
last_update:
  date: 2026-12-23
---

## What is IOC?

**→ Inversion of Control (IoC)** means handing over the control of **creating and managing objects** from your code to the **Spring framework**.

Using the table analogy from the lecture:

- **Without IoC:** You buy the parts and assemble the table yourself — in Java, that's manually writing `new Table();`.

- **With IoC:** A pre-made table is delivered straight to your home ready to use — **Spring** creates and manages the objects for you, so you just use them.

:::note
Objects are created and manage by Spring instead of us calling `new` and creating by ourself.
:::

---

<details className="accr">
<summary>Source Image</summary>

![What is IOC?](/img/spring-codingninja/section1/04-what-is-ioc/04-what-is-ioc.jpg)

</details>
