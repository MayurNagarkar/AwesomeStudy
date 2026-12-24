---
id: 15-recursion-i-pmi-base-case-factorial-fibonacci-array
title: "Recursion I: PMI, Base Case, Factorial, Fibonacci & Array"
sidebar_label: "Recursion I: PMI, Base Case, Factorial, Fibonacci & Array"
sidebar_position: 15
slug: /java-codingninja/java/java_interview_qa_simple/15-recursion-i-pmi-base-case-factorial-fibonacci-array
description: "Recursion I: PMI, Base Case, Factorial, Fibonacci & Array"
last_update:
  date: 2026-12-24
---

## Recursion I | PMI, Base Case, Factorial, Fibonacci & Array Recursion

## Recursion & PMI

### Q1. What is recursion, and what are its 3 essential parts?

Recursion is when a function calls itself to solve a smaller version of the same problem (just like Mathematical Induction / PMI):

1. **Base Case:** Stop condition (missing it causes StackOverflow/infinite calls).
2. **Recursive Call:** Trust the function to solve the smaller subproblem.
3. **Small Calculation:** Combine the result to solve the current step.

:::tip
Base case + Smaller recursive call + Small work.
:::

### Q2. What are the base cases and formulas for Factorial and Fibonacci?

- **Factorial:** Base `n == 0` -> `1`; return `n * fact(n - 1)`.
- **Fibonacci:** Base `n <= 1` -> `n`; return `fib(n - 1) + fib(n - 2)`.

:::tip
`Fact(0)=1; Fib(0)=0, Fib(1)=1`.
:::

---

## Array Recursion

### Q3. How do you recursively check if an array is sorted, or find First/Last/All indices?

- **Is Sorted:** Base `size <= 1` -> `true`; if `a[0] > a[1]` return `false`; else recurse on rest.
- **First Index:** Move left-to-right (`sI + 1`); base `sI == len` -> `-1`.
- **Last Index:** Move right-to-left (`sI - 1`); base `sI == -1` -> `-1`.
- **All Indices:** Recurse to end (return empty array), then prepend `startIndex` if `arr[startIndex] == x`.

:::tip
First Index goes forward (`+1`); Last Index goes backward (`-1`).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Recursion I: PMI, Base Case, Factorial, Fibonacci & Array](/img/java-codingninja/java/java_interview_qa_simple/15-recursion-i-pmi-base-case-factorial-fibonacci-array/java_page-0015.jpg)

</details>