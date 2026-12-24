---
id: 11-arrays-ii-core-array-algorithms
title: "Arrays II: Core Array Algorithms"
sidebar_label: "Arrays II: Core Array Algorithms"
sidebar_position: 11
slug: /java-codingninja/java/java_interview_qa_simple/11-arrays-ii-core-array-algorithms
description: "Arrays II: Core Array Algorithms"
last_update:
  date: 2026-12-24
---

## Arrays II (Core Array Algorithms) | Insertion, Reversal, Push Zeroes to End & Array Rotation

### Insertion, Reversal & Push Zeroes

**Q1. How do you insert an element at index 'b' in an array, and why shift in reverse?**

First check if `b` is valid (`0 <= b <= n`). Then shift elements one step right starting from the end down to `b` (`arr[i+1] = arr[i]`) so you don't overwrite values before moving them. Finally set `arr[b] = newValue`.

:::tip
Shift right from back-to-front so nothing gets overwritten.
:::

**Q2. How do you reverse an array in-place using Two Pointers?**

Put `start = 0` and `end = n - 1`. While `start < end`, swap `arr[start]` and `arr[end]`, then do `start++` and `end--`. Unlike creating a second array, this uses zero extra space.

:::tip
Swap start & end, move inward until they meet.
:::

**Q3. How do you push all zeroes to the end in one pass while keeping non-zero order?**

Use two pointers starting at `0`: `right` scans the array, and `left` marks where the next non-zero belongs. Whenever `arr[right] != 0`, swap `arr[left]` with `arr[right]` and do `left++`.

:::tip
Non-zero found? Swap with leftPointer and advance leftPointer.
:::

---

### Array Rotation

**Q4. Why do we always do 'x = x % n' first when rotating an array?**

Rotating an array of length `n` by `n` steps brings it back to the start. `x = x % n` handles cases where `x > n`.

:::tip
`x = x % n` removes full useless cycles.
:::

**Q5. Explain the Optimized Reversal Technique for Right and Left Rotation.**

Instead of using an extra array, do 3 in-place reversals (after `x = x % n`):

- **Right Rotation by x:** Reverse `(0..n-1)` → Reverse `(0..x-1)` → Reverse `(x..n-1)`.
- **Left Rotation by x:** Reverse `(0..n-1)` → Reverse `(0..n-x-1)` → Reverse `(n-x..n-1)`.

:::tip
Reverse ALL → Reverse Part 1 → Reverse Part 2.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Arrays II: Core Array Algorithms](/img/java-codingninja/java/java_interview_qa_simple/11-arrays-ii-core-array-algorithms/java_page-0011.jpg)

</details>