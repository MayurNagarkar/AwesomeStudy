---
id: 09-methods-in-java-declaration-pass-by-value-and-overloading
title: "Methods in Java: Declaration, Pass-by-Value, and Overloading"
sidebar_label: "Methods in Java: Declaration, Pass-by-Value, and Overloading"
sidebar_position: 9
slug: /java-codingninja/java/java_interview_qa_simple/09-methods-in-java-declaration-pass-by-value-and-overloading
description: "Methods in Java: Declaration, Pass-by-Value, and Overloading"
last_update:
  date: 2026-12-24
---

## Methods in Java | Declaration, Pass-by-Value, Call Stack & Method Overloading

## Methods, Pass-by-Value & Call Stack

### Q1. What is a method and what does `void` mean?

A method is a reusable block of code that does one specific job (`returnType` `name(params)`). Use `void` when the method doesn't return any value.

:::tip
`void` = no return value.
:::

### Q2. Is Java Pass-by-Value or Pass-by-Reference?

Java is **always Pass-by-Value**. It passes a copy of the variable's value to the method, so changing a primitive parameter inside the method never changes the original variable in `main()`.

```java
void change(int num) { num = num * 2; } // Original x stays 5!
```

:::tip
Java ALWAYS passes a copy of the value.
:::

### Q3. How does the Call Stack work in Java?

The Call Stack tracks active method calls in **LIFO (Last-In, First-Out)** order. Calling a method pushes its frame on top; finishing a method pops it off (e.g., `main` → `methodA` → `methodB`, then pops `B`, then `A`).

:::tip
Call Stack = LIFO stack of active methods.
:::

---

## Method Overloading

### Q4. What is Method Overloading, and how can overloaded methods differ?

Defining multiple methods with the same name in the same class but different parameter lists. They can differ in: (1) number of parameters, (2) data types of parameters, or (3) order of parameters. The compiler picks the right one at compile time.

:::tip
Same name, different parameters (Number, Type, or Order).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Methods in Java: Declaration, Pass-by-Value, and Overloading](/img/java-codingninja/java/java_interview_qa_simple/09-methods-in-java-declaration-pass-by-value-and-overloading/java_page-0009.jpg)

</details>