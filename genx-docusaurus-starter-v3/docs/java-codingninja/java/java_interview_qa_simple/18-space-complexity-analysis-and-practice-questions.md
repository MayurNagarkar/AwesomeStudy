---
id: 18-space-complexity-analysis-and-practice-questions
title: "Space Complexity Analysis and Practice Questions"
sidebar_label: "Space Complexity Analysis and Practice Questions"
sidebar_position: 18
slug: /java-codingninja/java/java_interview_qa_simple/18-space-complexity-analysis-and-practice-questions
description: "Space Complexity Analysis and Practice Questions"
last_update:
  date: 2026-12-24
---

## Space Complexity Analysis

### Q1. What is Space Complexity, and what are its 2 parts?
It is the extra memory an algorithm needs: **Fixed part** (simple variables/constants) + **Variable part** (grows with input size, like recursion stack or arrays). Summing 2 numbers is `O(1)`; holding an array of size `n` is `O(n)`.

:::tip
Space = Fixed variables + Variable memory (arrays / call stack).
:::

### Q2. What is Quick Sort's Space Complexity?
It comes from the recursion call stack: **`O(log n)`** in best/average case (balanced splits), and **`O(n)`** in worst case (completely unbalanced splits).

:::tip
Quick Sort stack: Balanced = `O(log n)`; Skewed = `O(n)`.
:::

### Q3. Quick check on common loop complexities?
Two separate loops (`n` and `m`) → `O(n + m)` time, `O(1)` space. Nested `n * n` loop or triangular loop (`j = n down to i`) → `O(n^2)` time, `O(1)` space.

:::tip
Separate loops add; nested loops multiply.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Space Complexity Analysis and Practice Questions](/img/java-codingninja/java/java_interview_qa_simple/18-space-complexity-analysis-and-practice-questions/java_page-0018.jpg)

</details>