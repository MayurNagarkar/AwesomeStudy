---
id: 41-priority-queues-heaps
title: "Priority Queues & Heaps"
sidebar_label: "Priority Queues & Heaps"
sidebar_position: 41
slug: /java-codingninja/java/java_interview_qa_simple/41-priority-queues-heaps
description: "Priority Queues & Heaps"
last_update:
  date: 2026-12-24
---

## Priority Queues & Heaps

> Binary Heaps (Min/Max), Array Formulas, Insert/DeleteMax, Heap Sort & K-Smallest

## Binary Heaps & Heap Sort

### Q1. Why is a Binary Heap the best way to implement a Priority Queue?

A Binary Heap gives `O(log n)` insert and delete, and `O(1)` find-min/max—better than arrays/lists (`O(n)`) and BSTs (`O(log n)` find-min). It is a **Complete Binary Tree** stored in a 0-indexed array with zero wasted space: `left = 2i + 1`, `right = 2i + 2`, `parent = (i - 1) / 2`.

:::tip
Heap = Complete Binary Tree in array: Insert/Delete O(log n), Peek O(1).
:::

### Q2. How do Insert, DeleteMax, and Heap Sort work in a Max-Heap?

- **Insert (Up-Heapify):** Add at end of array, swap up with parent while larger.
- **DeleteMax (Down-Heapify):** Save root, move last element to root, remove last, and `heapify(0)` down.
- **Heap Sort (In-place, `O(n log n)` worst-case):** Build Max-Heap from `n/2 - 1` down to `0`; then repeatedly swap root to the end, shrink heap size, and `heapify(0)`.
- **Java Inbuilt:** `new PriorityQueue<>()` is a **Min-Heap**; pass `Collections.reverseOrder()` for a **Max-Heap**.

:::tip
Insert = bubble UP; Delete = move last to root & heapify DOWN; Heap Sort = O(n log n) in-place.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Priority Queues & Heaps](/img/java-codingninja/java/java_interview_qa_simple/41-priority-queues-heaps/java_page-0041.jpg)

</details>