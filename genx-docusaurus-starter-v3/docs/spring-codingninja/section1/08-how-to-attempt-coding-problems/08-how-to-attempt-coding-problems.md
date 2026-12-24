---
id: 08-how-to-attempt-coding-problems
title: "Spring Container"
sidebar_label: "Spring Container"
sidebar_position: 9
slug: /spring-codingninja/section1/08-how-to-attempt-coding-problems
description: "Spring Container"
last_update:
  date: 2026-12-24
---

## Spring Container

### 1. Factory Pattern → Spring Container

- **Factory** is a general Java design pattern, not unique to Spring.
- **Spring Container** builds on that idea: whenever you need a table (or any object), you ask Spring for it instead of calling `new` yourself.

### 2. Key Concepts

- **Spring Container:** The central engine that creates, configures, and manages objects.
- **ApplicationContext:** The concrete Spring Container implementation.
- **Bean:** An object managed by the Spring Container (such as a `Table` instance).
- **XML:** One of the configuration mechanisms used to declare/wire beans.

→ Developer/caller requests an object → **Spring Container (`ApplicationContext`)** resolves it using configuration (like **XML**) and returns the **Bean**.

---

<details className="accr">
<summary>Source Image</summary>

![Spring Container](/img/spring-codingninja/section1/08-how-to-attempt-coding-problems/08-how-to-attempt-coding-problems.jpg)

</details>
