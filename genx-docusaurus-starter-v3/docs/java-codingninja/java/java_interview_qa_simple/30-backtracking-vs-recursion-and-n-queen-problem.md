---
id: 30-backtracking-vs-recursion-and-n-queen-problem
title: "Backtracking vs Recursion and N-Queen Problem"
sidebar_label: "Backtracking vs Recursion and N-Queen Problem"
sidebar_position: 30
slug: /java-codingninja/java/java_interview_qa_simple/30-backtracking-vs-recursion-and-n-queen-problem
description: "Backtracking vs Recursion and N-Queen Problem"
last_update:
  date: 2026-12-24
---

## Backtracking & N-Queen

### Q1. What is Backtracking, and how is it different from normal Recursion?

Backtracking uses recursion to try all options: pick a choice, explore it, and if it hits a dead end, **undo (backtrack)** that choice and try the next one. Three types: **Decision** (any valid answer), **Optimization** (best answer), and **Enumeration** (all valid answers).

:::tip
Try choice → Recurse → Undo choice if it fails.
:::

### Q2. How do you solve N-Queen using Backtracking?

Place queens one by one on safe cells. A cell `(i, j)` is attacked if another queen is in the same row, same column, or same diagonal (`k + l == i + j` or `k - l == i - j`). Set `board[i][j] = 1`, recurse for `n - 1` queens; if it fails, reset `board[i][j] = 0` (backtrack).

:::tip
Diagonals: `(k+l == i+j)` or `(k-l == i-j)`; Backtrack = reset `board[i][j] = 0`.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Backtracking vs Recursion and N-Queen Problem](/img/java-codingninja/java/java_interview_qa_simple/30-backtracking-vs-recursion-and-n-queen-problem/java_page-0030.jpg)

</details>