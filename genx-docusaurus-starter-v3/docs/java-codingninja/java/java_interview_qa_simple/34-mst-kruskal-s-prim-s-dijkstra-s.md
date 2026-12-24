---
id: 34-mst-kruskal-s-prim-s-dijkstra-s
title: "MST (Kruskal's & Prim's) & Dijkstra's"
sidebar_label: "MST (Kruskal's & Prim's) & Dijkstra's"
sidebar_position: 34
slug: /java-codingninja/java/java_interview_qa_simple/34-mst-kruskal-s-prim-s-dijkstra-s
description: "MST (Kruskal's & Prim's) & Dijkstra's"
last_update:
  date: 2026-12-24
---

## MST (Kruskal's & Prim's) & Dijkstra's

### Q1. What is a Minimum Spanning Tree (MST)?
A tree connecting all `n` vertices of a weighted undirected graph with exactly `n - 1` edges, no cycles, and the smallest possible total edge weight.

:::tip
All `n` vertices + `(n-1)` edges + no cycles + minimum weight.
:::

### Q2. Compare Kruskal's Algorithm and Prim's Algorithm.
- **Kruskal's (Edge-based):** Sort all edges by weight (`O(E log E)`), pick smallest edges that don't form a cycle using Union-Find (check if `findParent(u) != findParent(v)`). Basic complexity: `O(E log E + n·E)`; with Union by Rank & Path Compression it's much faster.
- **Prim's (Vertex-based):** Start at vertex `0`, repeatedly pick the unvisited vertex with the smallest connecting edge weight and update its neighbors. Complexity: `O(n²)` with matrix, or `O((n + E) log n)` with Adjacency List + Priority Queue.

:::tip
Kruskal's = Sort edges + Union-Find; Prim's = Grow tree from vertex `0`.
:::

### Q3. How does Dijkstra's Algorithm differ from Prim's Algorithm?
Dijkstra's finds the shortest path from a source node to all other nodes. The code is almost identical to Prim's, with one key difference: Prim's checks only the single edge weight (`edgeWeight < weight[v]`), while Dijkstra's checks the total distance from source: `distance[u] + edgeWeight < distance[v]`.

:::tip
Prim's = min single edge; Dijkstra's = min total path distance from source.
:::

---

<details className="accr">
<summary>Source Image</summary>

![MST (Kruskal's & Prim's) & Dijkstra's](/img/java-codingninja/java/java_interview_qa_simple/34-mst-kruskal-s-prim-s-dijkstra-s/java_page-0034.jpg)

</details>