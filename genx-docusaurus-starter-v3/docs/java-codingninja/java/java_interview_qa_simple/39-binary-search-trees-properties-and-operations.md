---
id: 39-binary-search-trees-properties-and-operations
title: "Binary Search Trees Properties and Operations"
sidebar_label: "Binary Search Trees Properties and Operations"
sidebar_position: 39
slug: /java-codingninja/java/java_interview_qa_simple/39-binary-search-trees-properties-and-operations
description: "Binary Search Trees Properties and Operations"
last_update:
  date: 2026-12-24
---

## Binary Search Trees (BST) | BST Property, Search, Check BST (3 Ways), Sorted Array to BST & Deletion

## BST Property & Checking BST

### Q1. What is the BST property, and what does its Inorder traversal give?

At every node, the entire left subtree is smaller and the entire right subtree is larger. An **Inorder traversal** of a BST always produces a **sorted ascending array** (which also makes converting BST → Sorted Linked List easy).

:::tip
`Left < Root < Right` everywhere; `Inorder = Sorted`.
:::

### Q2. What is the cleanest O(N) way to check if a Binary Tree is a valid BST?

Checking only immediate children fails (a deep right node could still be smaller than root). Pass valid `(min, max)` bounds top-down: check `root.data` is inside `[min, max]`, then recurse left with `(min, root.data - 1)` and right with `(root.data, max)` → `O(N)`.

:::tip
Top-down `(min, max)` range check = cleanest `O(N)`.
:::

---

## Construction & Deletion

### Q3. How do you build a balanced BST from a sorted array, and what are the 3 BST Deletion cases?

- **Sorted Array → Balanced BST:** Pick the middle element as root and recurse on left and right halves.
- **3 Deletion Cases:** 
  1. `Leaf` → return `null`; 
  2. `1 Child` → return that child;
  3. `2 Children` → replace node's data with the smallest node in its right subtree (or largest in left), then delete that replacement node.

:::tip
Delete with 2 children = replace with right-subtree minimum.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Binary Search Trees Properties and Operations](/img/java-codingninja/java/java_interview_qa_simple/39-binary-search-trees-properties-and-operations/java_page-0039.jpg)

</details>