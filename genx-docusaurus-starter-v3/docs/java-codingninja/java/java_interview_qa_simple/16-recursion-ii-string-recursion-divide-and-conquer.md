---
id: 16-recursion-ii-string-recursion-divide-and-conquer
title: "Recursion II: String Recursion & Divide-and-Conquer"
sidebar_label: "Recursion II: String Recursion & Divide-and-Conquer"
sidebar_position: 16
slug: /java-codingninja/java/java_interview_qa_simple/16-recursion-ii-string-recursion-divide-and-conquer
description: "Recursion II: String Recursion & Divide-and-Conquer"
last_update:
  date: 2026-12-24
---

## String Recursion & Divide-and-Conquer Sorting

:::tip[Q1. How do you recursively replace 'pi' with '3.14' in a string?]
**Base case:** length `0` or `1` → return as-is. If the first two chars are `'p'` and `'i'`, return `"3.14" + solve(str.substring(2))`; otherwise return `str.charAt(0) + solve(str.substring(1))`.

> **Tip:** Matches 'pi'? Prepend '3.14' & jump 2; else keep char & jump 1.
:::

:::tip[Q2. Compare Merge Sort and Quick Sort.]

| Feature | Merge Sort | Quick Sort |
| --- | --- | --- |
| **How it works** | Split array in half until size 1, then merge sorted halves. | Pick a pivot, put smaller left & larger right, recurse on both sides. |
| **Space** | Not in-place (needs extra array copy). | In-place (no extra array needed). |

> **Tip:** Merge = split then merge (extra space); Quick = partition around pivot (in-place).
:::

## Tower of Hanoi

:::tip[Q3. Explain the 3 recursive steps of Tower of Hanoi.]
**Rules:** move 1 top disk at a time, never put a larger disk on a smaller one.
**Base case:** if `n == 1`, move disk 1 from `src` to `dest`. Otherwise:

1. Move `n - 1` disks from `src` → `aux`.
2. Move disk `n` from `src` → `dest`.
3. Move `n - 1` disks from `aux` → `dest`.

> **Tip:** n-1 to Aux → Disk n to Dest → n-1 from Aux to Dest.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Recursion II: String Recursion & Divide-and-Conquer](/img/java-codingninja/java/java_interview_qa_simple/16-recursion-ii-string-recursion-divide-and-conquer/java_page-0016.jpg)

</details>