---
id: 24-linked-list-ii-midpoint-merge-reverse
title: "Linked List II: Midpoint, Merge & Reverse"
sidebar_label: "Linked List II: Midpoint, Merge & Reverse"
sidebar_position: 24
slug: /java-codingninja/java/java_interview_qa_simple/24-linked-list-ii-midpoint-merge-reverse
description: "Linked List II: Midpoint, Merge & Reverse"
last_update:
  date: 2026-12-24
---

## Linked List II

> Midpoint (Slow/Fast), Merge Sorted Lists, Merge Sort & Reverse LL

## Midpoint, Merge & Reverse

### Q1. How do you find the Midpoint of a Linked List in ONE pass?

Use two pointers: `slow = head` (moves `1` step) and `fast = head.next` (moves `2` steps). When `fast` reaches the end, `slow` is right at the middle (returns the first middle for even lengths).

:::tip
Slow moves 1 step, Fast moves 2 steps → Fast hits end, Slow is at middle.
:::

### Q2. How do Merge Two Sorted Lists and Merge Sort work on Linked Lists?

- **Merge**: Compare both heads, attach the smaller node to a new list, advance that pointer, and append whichever list is left at the end.
- **Merge Sort**: Find midpoint using Slow/Fast pointers, split into two halves, recursively sort both, and merge them.

:::tip
LL Merge Sort = Slow/Fast split + Merge two sorted lists.
:::

### Q3. Compare the best Recursive vs. Iterative ways to Reverse a Linked List.

- **Best Recursive (`O(n)`)**: Reverse `head.next`; note that `head.next` is now the tail of the reversed part, so just do `head.next.next = head; head.next = null;`.
- **Iterative (`O(n)`, 3 pointers)**: Use `prev = null`, `curr`, and `next`. Save `next`, flip `curr.next = prev`, then shift all 3 pointers forward.

:::tip
Iterative = 3 pointers (`prev`, `curr`, `next`): Save → Flip → Shift.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Linked List II: Midpoint, Merge & Reverse](/img/java-codingninja/java/java_interview_qa_simple/24-linked-list-ii-midpoint-merge-reverse/java_page-0024.jpg)

</details>