---
id: 21-oops-iii-final-references-abstract-classes-interfaces
title: "OOPS III: final References, Abstract Classes & Interfaces"
sidebar_label: "OOPS III: final References, Abstract Classes & Interfaces"
sidebar_position: 21
slug: /java-codingninja/java/java_interview_qa_simple/21-oops-iii-final-references-abstract-classes-interfaces
description: "OOPS III: final References, Abstract Classes & Interfaces"
last_update:
  date: 2026-12-24
---

## Object-Oriented Programming (OOPS III)

### final References, Abstract Classes & Interfaces

#### Q1. Can you change elements inside a 'final' array or list?

**Yes!** Making a reference `final` only stops you from pointing it to a different object—you can still modify the items inside it.

:::tip
final reference = cannot point elsewhere, CAN edit contents.
:::

---

#### Q2. What is an Abstract Class?

A blueprint class that **cannot be instantiated directly** and can have both **abstract methods** (no body) and **normal (concrete) methods**. Any child class must implement all abstract methods before you can create objects of it.

:::tip
Abstract class = half-built blueprint; child must finish abstract methods.
:::

---

#### Q3. How is an Interface different from a Class?

An interface is a contract of abstract behaviors implemented via `implements`. You **cannot instantiate** it, it has **no constructors**, its fields are always `static final`, and an interface can extend multiple interfaces. Use `@Override` when implementing its methods.

:::tip
Interface = no objects, no constructors, only static final fields, uses implements.
:::

---

<details className="accr">
<summary>Source Image</summary>

![OOPS III: final References, Abstract Classes & Interfaces](/img/java-codingninja/java/java_interview_qa_simple/21-oops-iii-final-references-abstract-classes-interfaces/java_page-0021.jpg)

</details>