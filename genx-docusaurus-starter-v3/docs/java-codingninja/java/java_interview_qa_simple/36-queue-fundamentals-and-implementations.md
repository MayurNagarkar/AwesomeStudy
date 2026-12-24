---
id: 36-queue-fundamentals-and-implementations
title: "Queue Fundamentals and Implementations"
sidebar_label: "Queue Fundamentals and Implementations"
sidebar_position: 36
slug: /java-codingninja/java/java_interview_qa_simple/36-queue-fundamentals-and-implementations
description: "Queue Fundamentals and Implementations"
last_update:
  date: 2026-12-24
---

## Queue Fundamentals & Implementations

## Q1. What is a Queue, how do FRONT and REAR work, and where are Queues used?

A Queue is open at both ends and follows **FIFO** (First In, First Out)—insert at rear (`enqueue`), remove from front (`dequeue`). Start with `FRONT = REAR = -1`; first enqueue sets `FRONT = 0`; last dequeue resets both to `-1`. Used in **CPU/Disk scheduling, I/O buffers, interrupts, and call centers**.

:::tip
FIFO = First In First Out; Enqueue at Rear, Dequeue at Front.
:::

## Q2. How do Circular Array Queue, Dynamic Queue, and Linked List Queue work?

- **Circular Array**: Uses `(index + 1) % capacity` to wrap around.
- **Dynamic Queue**: When full, doubles capacity and copies elements linearly from `firstIndex` to unwrap the cycle.
- **Linked List Queue**: Enqueue at `tail`, dequeue from `head` (inbuilt Java: `Queue<Integer> q = new LinkedList<>();`).

:::tip
Wrap with `% capacity`; unwrap linearly when doubling.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Queue Fundamentals and Implementations](/img/java-codingninja/java/java_interview_qa_simple/36-queue-fundamentals-and-implementations/java_page-0036.jpg)

</details>