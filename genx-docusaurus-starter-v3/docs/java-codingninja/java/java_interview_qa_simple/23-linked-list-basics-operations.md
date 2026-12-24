---
id: 23-linked-list-basics-operations
title: "Linked List Basics & Operations"
sidebar_label: "Linked List Basics & Operations"
sidebar_position: 23
slug: /java-codingninja/java/java_interview_qa_simple/23-linked-list-basics-operations
description: "Linked List Basics & Operations"
last_update:
  date: 2026-12-24
---

## Linked List Basics & Operations

### Q1. What is a Linked List, and how is it different from an Array?

A Linked List stores elements in nodes connected by pointers (not contiguous in memory). **It grows and shrinks dynamically** at runtime.
Each node has `data` and `next`; the first node is **Head** (never lose it!) and the last node is **Tail** pointing to `null`.

:::tip
Non-contiguous, dynamic size, connected by next pointers.
:::

### Q2. What are the 4 types of Linked Lists?

- **Singly:** One `next` pointer; tail points to `null`.
- **Doubly:** Both `next` and `prev` pointers.
- **Circular:** Tail points back to `head` (no `null`).
- **Circular Doubly:** Both `next` / `prev` + circular wrap.

:::tip
Singly (→), Doubly (↔), Circular (loop), Circular Doubly (↔ loop).
:::

### Q3. How do Insert and Delete work in a Singly Linked List?

- **Insert Start:** `newNode.next = head; head = newNode;`
- **Insert End / Middle:** Traverse to the node right before the spot, link `newNode.next = n.next`, then `n.next = newNode`.
- **Delete Start:** `head = head.next;`
- **Delete End / Middle:** Track `prev` node and bypass target via `prev.next = target.next` (or `null` for tail).

:::tip
Always link `newNode.next` BEFORE changing `prev.next` so you don't lose the rest of the list.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Linked List Basics & Operations](/img/java-codingninja/java/java_interview_qa_simple/23-linked-list-basics-operations/java_page-0023.jpg)

</details>