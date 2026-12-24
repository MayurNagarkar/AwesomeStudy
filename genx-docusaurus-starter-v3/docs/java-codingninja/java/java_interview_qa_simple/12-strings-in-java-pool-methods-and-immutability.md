---
id: 12-strings-in-java-pool-methods-and-immutability
title: "Strings in Java: Pool, Methods, and Immutability"
sidebar_label: "Strings in Java: Pool, Methods, and Immutability"
sidebar_position: 12
slug: /java-codingninja/java/java_interview_qa_simple/12-strings-in-java-pool-methods-and-immutability
description: "Strings in Java: Pool, Methods, and Immutability"
last_update:
  date: 2026-12-24
---

## Strings in Java | String Pool vs. Heap, Methods, Immutability, StringBuffer & StringBuilder

## String Pool, Methods & Immutability

### Q1. What is the difference between String literal and 'new String(...)'?

A **String literal** (`String s = "Hello";`) goes into the **String Common Pool**, where identical strings share the same memory. `new String("Hello")` creates a brand-new separate object in **Heap memory** every time (no sharing).

:::tip
Literal = Shared Pool; new String() = Separate Heap object.
:::

### Q2. What are the most important String methods to remember?

`length()`, `charAt(i)`, `indexOf(ch)`, `substring(start, end)`, `contains()`, `endsWith()`, `replace()`, `split()`, `toLowerCase()` / `toUpperCase()`, `compareto()` (returns `0` if equal, `<0` if smaller, `>0` if larger).

:::tip
`compareTo`: `0` = equal, negative = smaller, positive = larger.
:::

---

## String Pool, Methods & Immutability

### Q3. Why are Strings immutable, and when should you use StringBuilder vs. StringBuffer?

Strings are immutable because literals share memory in the String Pool—changing one would break other variables pointing to it. Changing a String in a loop creates lots of garbage objects.

- **StringBuffer**: Mutable + **synchronized** (thread-safe).
- **StringBuilder**: Mutable + **not synchronized** (faster for single-threaded code).

:::tip
String = Immutable; StringBuffer = Mutable & Thread-safe; StringBuilder = Mutable & Fast.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Strings in Java: Pool, Methods, and Immutability](/img/java-codingninja/java/java_interview_qa_simple/12-strings-in-java-pool-methods-and-immutability/java_page-0012.jpg)

</details>