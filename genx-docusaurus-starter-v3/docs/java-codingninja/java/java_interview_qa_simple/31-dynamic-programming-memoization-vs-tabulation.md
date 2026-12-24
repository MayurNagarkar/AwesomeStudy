---
id: 31-dynamic-programming-memoization-vs-tabulation
title: "Dynamic Programming: Memoization vs Tabulation"
sidebar_label: "Dynamic Programming: Memoization vs Tabulation"
sidebar_position: 31
slug: /java-codingninja/java/java_interview_qa_simple/31-dynamic-programming-memoization-vs-tabulation
description: "Dynamic Programming: Memoization vs Tabulation"
last_update:
  date: 2026-12-24
---

## Dynamic Programming I

> Memoization vs. DP, Fibonacci, Frog Jump, Unique Paths, Triangle & Matrix Max Path

## Memoization vs. Bottom-Up DP

:::info Q1. What is the difference between Memoization and Dynamic Programming (Tabulation)?
Naive recursion repeats the same subproblems (Fibonacci takes `O(2^n)`). Both Memoization and DP store answers so each subproblem runs once (`O(n)`):

- **Memoization (Top-Down):** Recursion + an `ans[]` array initialized to `-1` to cache results.
- **DP / Tabulation (Bottom-Up):** Iterative loop starting from base cases (`ans[0]=0`, `ans[1]=1`). Better because it avoids recursion stack space.

**Tip:** Memoization = Top-down (recursion + cache); DP = Bottom-up (iterative loop).
:::

## 1D & 2D Grid DP Problems

:::info Q2. Summarize the DP transitions for Frog Jump, Unique Paths, Triangle, and Matrix Max Path.

- **Frog Jump:** `DP[i] = min(1-step cost + DP[i+1], 2-step cost + DP[i+2])`.
- **Unique Paths (with -1 obstacles):** If blocked → `0`; else `dp[i][j] = (dp[i-1][j] + dp[i][j-1]) % mod` (`O(N × M)`)
- **Triangle Min Sum:** Bottom-up from last row: `DP[i][j] = ARR[i][j] + min(DP[i+1][j], DP[i+1][j+1])`. Answer at `DP[0][0]`.
- **Matrix Max Path Sum:** Update in-place top-to-bottom adding `max(up, up-left, up-right)`. Answer is max of last row (`O(1)` extra space).

**Tip:** Workflow: Recursion → Memoization → Bottom-up DP.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Dynamic Programming: Memoization vs Tabulation](/img/java-codingninja/java/java_interview_qa_simple/31-dynamic-programming-memoization-vs-tabulation/java_page-0031.jpg)

</details>