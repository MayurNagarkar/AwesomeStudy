---
id: 19-object-oriented-programming-oops-i-q-a
title: "Object-Oriented Programming (OOPS I) Q&A"
sidebar_label: "Object-Oriented Programming (OOPS I) Q&A"
sidebar_position: 19
slug: /java-codingninja/java/java_interview_qa_simple/19-object-oriented-programming-oops-i-q-a
description: "Object-Oriented Programming (OOPS I) Q&A"
last_update:
  date: 2026-12-24
---

## Object-Oriented Programming (OOPS I) | Classes, Objects, Constructors, this, Access Modifiers, final & static

## Classes, Objects, Constructors & this

### Q1. What is the difference between a Class and an Object?

A **Class** is a blueprint (like an empty form). An **Object** is a real instance created from that blueprint (like a filled-out form). Each `new Car()` creates a separate object in memory.

:::tip
Class = Blueprint; Object = Real thing built from it.
:::

### Q2. What is a Constructor, and what does 'this' do?

A **Constructor** initializes an object when created—it has the **same name as the class and no return type** (can be Default or Parameterized). **`this`** refers to the current object, used when parameter names match field names (`this.name = name;`).

:::tip
Constructor = same name, no return type; this = current object.
:::

## Access Modifiers, final & static

### Q3. Explain Java's 4 Access Modifiers in simple words.

- `private`: Same class only.
- `default` (no keyword): Same package only.
- `protected`: Same package + subclasses in other packages.
- `public`: Everywhere.

:::tip
private (class) → default (package) → protected (+subclasses) → public (all).
:::

### Q4. What do 'final' and 'static' do?

**`final`** makes a variable constant—reassigning it gives a compile-time error.
**`static`** makes a variable or method belong to the **class itself** (shared across all objects, memory created only once, callable without creating an object).

:::tip
final = cannot reassign; static = shared by the whole class.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Object-Oriented Programming (OOPS I) Q&A](/img/java-codingninja/java/java_interview_qa_simple/19-object-oriented-programming-oops-i-q-a/java_page-0019.jpg)

</details>