---
id: 25-stacks-basics-dynamic-generic-balanced-parentheses
title: "Stacks: Basics, Dynamic/Generic & Balanced Parentheses"
sidebar_label: "Stacks: Basics, Dynamic/Generic & Balanced Parentheses"
sidebar_position: 25
slug: /java-codingninja/java/java_interview_qa_simple/25-stacks-basics-dynamic-generic-balanced-parentheses
description: "Stacks: Basics, Dynamic/Generic & Balanced Parentheses"
last_update:
  date: 2026-12-24
---

## Stacks | LIFO, O(1) Operations, Dynamic/Generic/LL Stacks & Balanced Parentheses

### Stack Basics & Implementations

#### Q1. What is a Stack, its main operations, and their time complexity?

A Stack is a linear structure following **LIFO (Last In, First Out)**—like a pile of books. Operations `push()`, `pop()`, `top()/peek()`, `size()`, and `isEmpty()` all run in `O(1)` time (space is `O(n)`). Popping an empty stack is **Stack Underflow**; pushing to a full stack is **Stack Overflow**.

:::tip
LIFO = Last In First Out; all operations = O(1).
:::

#### Q2. How does a Dynamic Stack fix fixed-array limits, and why use Generics?

When the array is full (`nextIndex == capacity`), a **Dynamic Stack** creates a new array of **double size (`2 * capacity`)** and copies elements over. Using **Generics (`<T>`)** lets one stack class work for any type (Integer, String, etc.).

:::tip
Full array → double capacity & copy; `<T>` = works for any type.
:::

#### Q3. How do you check Balanced Parentheses using a Stack?

Loop through the string: **push** every opening bracket (`(`, `{`, `[`). For a closing bracket, check if the stack top matches and **pop** (if empty or mismatch → Unbalanced). At the end, if the stack is **empty** → Balanced!

:::tip
Open → Push; Close → Match & Pop; Empty at end = Balanced.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Stacks: Basics, Dynamic/Generic & Balanced Parentheses](/img/java-codingninja/java/java_interview_qa_simple/25-stacks-basics-dynamic-generic-balanced-parentheses/java_page-0025.jpg)

</details>