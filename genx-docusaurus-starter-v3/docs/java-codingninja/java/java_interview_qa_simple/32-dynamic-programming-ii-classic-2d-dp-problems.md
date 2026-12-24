---
id: 32-dynamic-programming-ii-classic-2d-dp-problems
title: "Dynamic Programming II Classic 2D DP Problems"
sidebar_label: "Dynamic Programming II Classic 2D DP Problems"
sidebar_position: 32
slug: /java-codingninja/java/java_interview_qa_simple/32-dynamic-programming-ii-classic-2d-dp-problems
description: "Dynamic Programming II Classic 2D DP Problems"
last_update:
  date: 2026-12-24
---

## Dynamic Programming II

*0/1 Knapsack, Longest Common Subsequence (LCS) & Min Cost Path*

## Classic 2D DP Problems

### Q1. Explain the idea behind 0/1 Knapsack.

For each item (usable once), if its weight exceeds remaining capacity, skip it. Otherwise take `max(Include item, Exclude item)` : including adds `values[i]` and reduces capacity by `weight[i]`.

:::tip
0/1 Knapsack = `max(Take item & reduce capacity, Skip item)`.
:::

### Q2. How do you solve Longest Common Subsequence (LCS) in O(m x n)?

Use a 2D table `dp[m+1][n+1]` (row 0 and col 0 are `0`). If characters match: `1 + dp[i-1][j-1]` . If they don't match: `max(dp[i-1][j], dp[i][j-1])` . Answer is `dp[m][n]` .

:::tip
Match goes to 1 + diagonal; no match uses max(up, left).
:::

### Q3. How do you solve Min Cost Path (Right, Down, Diagonal) in O(m x n)?

Fill a 2D table bottom-up from `(m-1, n-1)` back to `(0, 0)` : fill the last row and last column first, then for every cell compute `ans[i][j] = input[i][j] + min(right, diagonal, down)` . Answer is `ans[0][0]` .

:::tip
Cell cost + minimum(right, down, diagonal) from bottom-right to top-left.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Dynamic Programming II Classic 2D DP Problems](/img/java-codingninja/java/java_interview_qa_simple/32-dynamic-programming-ii-classic-2d-dp-problems/java_page-0032.jpg)

</details>