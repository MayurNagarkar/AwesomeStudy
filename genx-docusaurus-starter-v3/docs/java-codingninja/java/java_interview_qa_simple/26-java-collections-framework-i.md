---
id: 26-java-collections-framework-i
title: "Java Collections Framework I"
sidebar_label: "Java Collections Framework I"
sidebar_position: 26
slug: /java-codingninja/java/java_interview_qa_simple/26-java-collections-framework-i
description: "Java Collections Framework I"
last_update:
  date: 2026-12-24
---

## Java Collections Framework I

ArrayList, Queue, PriorityQueue, Deque, HashSet/TreeSet, HashMap/TreeMap & Problems

## Core Java Collections

### Q1. Quick interview comparison of ArrayList, Queue, PriorityQueue, and Deque?

- **`ArrayList`**: Resizable array; keeps insertion order, allows duplicates, fast random access, slower middle insert/delete.
- **`Queue` (`LinkedList`)**: FIFO (First In, First Out).
- **`PriorityQueue`**: Heap-backed; serves highest/lowest priority first; `add()` & `poll()` take `O(log n)`.
- **`Deque` (`ArrayDeque`)**: Double-ended queue—add/remove from both ends (acts as Queue or Stack).

:::tip
ArrayList (index) | Queue (FIFO) | PriorityQueue (heap) | Deque (both ends).
:::

### Q2. Compare HashSet, LinkedHashSet, TreeSet, HashMap, and TreeMap.

| Collection | Duplicates? | Ordering | Speed |
| :--- | :--- | :--- | :--- |
| `HashSet` / `LinkedHashSet` | No | None / Insertion order | `O(1)` avg |
| `TreeSet` | No | Sorted (Red-Black Tree) | `O(log N)` |
| `HashMap` | Unique keys | No order | `O(1)` avg |
| `TreeMap` | Unique keys | Sorted keys | `O(log N)` |

:::tip
Hash = Fast O(1), unordered; Linked = insertion order; Tree = Sorted O(log N).
:::

---

## Classic Collection Problems

### Q3. How do you solve Next Greater Element, K Largest Elements, and 2 Sum?

- **Next Greater Element (`O(n)`)**: Traverse right-to-left with a **Stack**; pop smaller/equal elements; top is NGE (or `-1` if empty); push current.
- **K Largest Elements (`O(n log k)`)**: Use a max-heap `PriorityQueue` (`Collections.reverseOrder()`) and pop `k` times.
- **2 Sum (`O(N)`)**: One pass with a **HashMap** storing `value -> index`; check if `target - nums[i]` is already in the map.

:::tip
NGE = Stack; K Largest = PriorityQueue; 2 Sum = HashMap (target - x).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Java Collections Framework I](/img/java-codingninja/java/java_interview_qa_simple/26-java-collections-framework-i/java_page-0026.jpg)

</details>