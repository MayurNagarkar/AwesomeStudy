---
id: 37-generic-trees-n-ary-treenode-level-wise-input-traversals
title: "Generic Trees: N-ary TreeNode, Level-Wise Input & Traversals"
sidebar_label: "Generic Trees: N-ary TreeNode, Level-Wise Input & Traversals"
sidebar_position: 37
slug: /java-codingninja/java/java_interview_qa_simple/37-generic-trees-n-ary-treenode-level-wise-input-traversals
description: "Generic Trees: N-ary TreeNode, Level-Wise Input & Traversals"
last_update:
  date: 2026-12-24
---

## Generic Trees

### Q1. How do you represent a Generic (N-ary) Tree node and take level-wise input?

Each `TreeNode<T>` stores `T data` and `ArrayList<TreeNode<T>> children`. For **level-wise input**, use a `Queue`: push root, pop front, read its children, attach them, and push each child into the queue.

:::tip
Children stored in ArrayList; Level-wise input uses a Queue.
:::

### Q2. What is the difference between Height and Depth, and how do you print nodes at level k?

**Depth** is distance from the root (`root = 0`). **Height** is longest path from root to a leaf (`null = 0`, `single node = 1`). To **print at level k**: if `k == 0` print `root.data`; else recurse on every child with `k - 1`. Preorder prints root first, then recurses on children.

:::tip
Depth = distance from root (0 at root); Print level k → recurse with k - 1.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Generic Trees: N-ary TreeNode, Level-Wise Input & Traversals](/img/java-codingninja/java/java_interview_qa_simple/37-generic-trees-n-ary-treenode-level-wise-input-traversals/java_page-0037.jpg)

</details>