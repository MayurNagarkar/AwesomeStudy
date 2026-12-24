---
id: 33-graph-basics-representations-traversals
title: "Graph Basics, Representations & Traversals"
sidebar_label: "Graph Basics, Representations & Traversals"
sidebar_position: 33
slug: /java-codingninja/java/java_interview_qa_simple/33-graph-basics-representations-traversals
description: "Graph Basics, Representations & Traversals"
last_update:
  date: 2026-12-24
---

## Graphs I | Tree vs. Graph, Representations, DFS, BFS, Disconnected Graphs & Pathfinding

## Graph Basics, Representations & Traversals

### Q1. How is a Graph different from a Tree, and how many edges can `N` nodes have?

A **Tree** is a connected graph with **no cycles**. A Graph can be disconnected and can have cycles. For N nodes: minimum edges = 0 (or N - 1 if connected), maximum edges = N(N - 1)/2.

:::tip
Connected min = N-1 edges; Complete max = N(N-1)/2.
:::

### Q2. Compare Adjacency List vs. Adjacency Matrix.

**Adjacency Matrix (`n × n` 2D array)**: `O(1)` edge lookup and easy to code, but uses `O(N^2)` space.

**Adjacency List**: Each vertex stores only its neighbors—saves space for sparse graphs. For **Directed** graphs set only `edges[i][j] = 1`; for **Weighted** graphs store the weight instead of `1`.

:::tip
Matrix = O(1) lookup, O(N^2) space; List = space-efficient.
:::

### Q3. Compare DFS vs. BFS, and how do you handle Disconnected Graphs?

**DFS** goes deep first using recursion; **BFS** goes level-by-level using a **Queue** (and finds the shortest path in unweighted graphs by tracking a parent map). 

For **disconnected graphs** (or finding all connected components), loop `0..n-1` and launch DFS/BFS on every unvisited node.

:::tip
DFS = Recursion (deep); BFS = Queue (level-wise & shortest path).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Graph Basics, Representations & Traversals](/img/java-codingninja/java/java_interview_qa_simple/33-graph-basics-representations-traversals/java_page-0033.jpg)

</details>