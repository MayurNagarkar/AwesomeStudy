---
id: 17-time-complexity-and-big-o-rules
title: "Time Complexity and Big-O Rules"
sidebar_label: "Time Complexity and Big-O Rules"
sidebar_position: 17
slug: /java-codingninja/java/java_interview_qa_simple/17-time-complexity-and-big-o-rules
description: "Time Complexity and Big-O Rules"
last_update:
  date: 2026-12-24
---

## Time Complexity

Performance vs. Complexity, Big-O, Loop Rules & Search Complexities

## Big-O & Complexity Rules

### Q1. What is the difference between Performance and Complexity?

**Performance** is actual run time on a specific machine/compiler. **Complexity** is how the number of operations grows as input size `N` grows (independent of hardware).

:::tip
Performance = machine speed; Complexity = scaling with `N`.
:::

### Q2. What is Big-O notation, and why do we drop constants?

Big-O gives the upper bound (worst-case growth rate) as `N` becomes huge. Constants and smaller terms don't matter for large `N`, so `5n + 4` becomes `O(n)` and `n^2 + 1` becomes `O(n^2)`.

:::tip
Drop constants & smaller terms; keep the biggest term.
:::

### Q3. Quick rules for finding loop time complexity?

- **Single loop (N times):** `O(N)`
- **Nested loops (N × M):** `O(N * M)`
- **if-else:** Take the slower branch (`max`).
- **Dividing N by 8 each step:** `O(log₈ N)`.
- **Linear Search vs. Binary Search:** Linear is `O(1)` best / `O(N)` worst; Binary is always `O(log₂ N)`.

:::tip
Dividing input each step = logarithmic `O(log N)`.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Time Complexity and Big-O Rules](/img/java-codingninja/java/java_interview_qa_simple/17-time-complexity-and-big-o-rules/java_page-0017.jpg)

</details>