---
id: 40-hashmap-internals-q-a
title: "Hashmap Internals Q&A"
sidebar_label: "Hashmap Internals Q&A"
sidebar_position: 40
slug: /java-codingninja/java/java_interview_qa_simple/40-hashmap-internals-q-a
description: "Hashmap Internals Q&A"
last_update:
  date: 2026-12-24
---

## HashMap Internals

### Q1. How does a HashMap achieve O(1) average time, and how does it differ from TreeMap?

A `HashMap` converts each key to a bucket index using a **Hash Code + Compression Function** (`% numBuckets`) for `O(1)` average insert/search/delete. A `TreeMap` uses a balanced BST and takes `O(log N)` (keys stay sorted).

:::tip
HashMap = Hash Table `O(1)`; TreeMap = Balanced BST `O(log N)`.
:::

### Q2. What is a Collision, and how do Separate Chaining and Open Addressing handle it?

A **collision** happens when two different keys map to the same bucket index.

- **Separate Chaining (preferred):** Each bucket holds a **Linked List** of all entries that land there.
- **Open Addressing:** Searches for the next empty slot using Linear Probing (`+i`), Quadratic Probing (`+i^2`), or Double Hashing.

:::tip
Separate Chaining = Linked List per bucket (easiest & preferred).
:::

### Q3. What is Load Factor, and when does Rehashing happen?

**Load Factor** = `n / b` (entries ÷ buckets). Whenever `loadFactor > 0.7`, we **Rehash**: double the bucket array size (`2 * numBuckets`) and re-insert all existing entries so buckets stay tiny and operations stay `O(1)`.

:::tip
Load Factor > 0.7 → Double buckets & re-insert everything.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Hashmap Internals Q&A](/img/java-codingninja/java/java_interview_qa_simple/40-hashmap-internals-q-a/java_page-0040.jpg)

</details>