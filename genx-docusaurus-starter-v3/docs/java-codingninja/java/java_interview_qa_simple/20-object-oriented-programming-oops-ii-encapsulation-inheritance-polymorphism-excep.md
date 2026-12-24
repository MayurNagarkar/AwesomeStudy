---
id: 20-object-oriented-programming-oops-ii-encapsulation-inheritance-polymorphism-excep
title: "Object-Oriented Programming (OOPS II): Encapsulation, Inheritance, Polymorphism & Exception Handling"
sidebar_label: "Object-Oriented Programming (OOPS II): Encapsulation, Inheritance, Polymorphism & Exception Handling"
sidebar_position: 20
slug: /java-codingninja/java/java_interview_qa_simple/20-object-oriented-programming-oops-ii-encapsulation-inheritance-polymorphism-excep
description: "Object-Oriented Programming (OOPS II): Encapsulation, Inheritance, Polymorphism & Exception Handling"
last_update:
  date: 2026-12-24
---

## Object-Oriented Programming (OOPS II) | Encapsulation, Inheritance, Polymorphism & Exception Handling

## Encapsulation, Inheritance & Polymorphism

### Q1. What is Encapsulation and how do you do it in Java?

Wrapping data and methods together like a protective shield. Make variables `private` and provide `public` getters and setters to control access.

:::tip
Encapsulation = private fields + public getters/setters.
:::

### Q2. What is Inheritance, and what is `super` used for?

A child class inherits fields and methods from a parent class using `extends` so you don't repeat code. `super` refers to the immediate parent object and is used to call the parent constructor or parent members.

:::tip
`extends` = inherit; `super` = parent class reference.
:::

### Q3. What is the difference between Compile-Time and Runtime Polymorphism?

- **Compile-Time (Static):** Method Overloading (same name, different parameters) + `+` operator.
- **Runtime (Dynamic):** Method Overriding (child rewrites parent's method; Java picks the right one at runtime based on the actual object).

:::tip
Overloading = Compile-time; Overriding = Runtime.
:::

---

## Exception Handling

### Q4. What is the difference between an Error and an Exception?

Both extend `Throwable`. **Errors** (like `OutOfMemoryError`, `StackOverflowError`) are serious crashes you shouldn't try to catch. **Exceptions** (like `ArithmeticException`, `NullPointerException`) happen in valid code and can be caught and handled.

:::tip
Errors = fatal crashes; Exceptions = recoverable runtime issues.
:::

### Q5. How do `try`, `catch`, and `finally` work?

Put risky code in `try`, handle specific errors in `catch` (you can have multiple catch blocks), and put cleanup code (like closing files) in `finally` because **`finally` always runs** whether an exception happens or not.

:::tip
try (risky) -> catch (handle) -> finally (always runs).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Object-Oriented Programming (OOPS II): Encapsulation, Inheritance, Polymorphism & Exception Handling](/img/java-codingninja/java/java_interview_qa_simple/20-object-oriented-programming-oops-ii-encapsulation-inheritance-polymorphism-excep/java_page-0020.jpg)

</details>