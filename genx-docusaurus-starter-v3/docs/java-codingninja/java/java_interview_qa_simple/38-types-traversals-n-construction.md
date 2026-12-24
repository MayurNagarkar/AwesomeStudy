---
id: 38-page-38
title: "Types, Traversals & Construction"
sidebar_label: "Types, Traversals & Construction"
sidebar_position: 38
slug: /java-codingninja/java/java_interview_qa_simple/38-page-38
description: "Types, Traversals & Construction"
last_update:
  date: 2026-12-24
---

## Types, Traversals & Construction

### Q1. Name the 5 types of Binary Trees in one line each.

- **Full**: Every node has `0` or `2` children.
- **Complete**: All levels full except last (filled left-to-right).
- **Perfect**: All internal nodes have `2` children and all leaves at the same level.
- **Degenerate**: Every internal node has `1` child (like a linked list).
- **Balanced**: Left/right subtree height difference is at most `1` everywhere.

:::tip
Full (0 or 2) | Complete (left-filled) | Perfect (all full) | Balanced (difference at most 1)
:::

### Q2. What are Preorder, Inorder, and Postorder, and how do you build a tree from Preorder + Inorder?

- **Preorder**: Root to Left to Right.
- **Inorder**: Left to Root to Right.
- **Postorder**: Left to Right to Root.
- **Build from Pre + In**: First element of Preorder is the root. Find it in Inorder: everything left of it is the left subtree, and everything right is the right subtree. Recurse on both halves.

:::tip
Preorder gives Root first; Inorder splits Left from Right.
:::

---

## Diameter of a Binary Tree

### Q3. How do you find the Diameter of a Binary Tree in O(n) instead of O(n squared)?

Diameter is the longest path between two nodes: `max(leftHeight + rightHeight, leftDiameter, rightDiameter)`. Calling `height()` at every node takes O(n * h) (O(n squared) for a skewed tree). Instead, return a `Pair(height, diameter)` in one bottom-up pass so each node is visited only once, giving O(n).

:::tip
Return `Pair(height, diameter)` in one pass to get O(n).
:::

---

<details className="accr">
<summary>Source Image</summary>

![Page 38](/img/java-codingninja/java/java_interview_qa_simple/38-page-38/java_page-0038.jpg)

</details>