---
id: 13-2d-arrays-memory-storage-and-traversals
title: "2D Arrays Memory Storage and Traversals"
sidebar_label: "2D Arrays Memory Storage and Traversals"
sidebar_position: 13
slug: /java-codingninja/java/java_interview_qa_simple/13-2d-arrays-memory-storage-and-traversals
description: "2D Arrays Memory Storage and Traversals"
last_update:
  date: 2026-12-24
---

## 2D Arrays | Memory Storage, Spiral Print, Wave Print & Jagged Arrays

## 2D Arrays & Matrix Traversals

### Q1. How is a 2D array stored in Java memory?

A 2D array is an array of 1D arrays. The variable `T` holds references to row arrays, and each row array holds the actual numbers. Printing `T[0]` prints that row's memory address.

:::tip
2D Array = Array of row references.
:::

### Q2. How do Spiral Print and Wave Print work?

- **Spiral Print:** Print outer boundary to inner boundary clockwise using 4 loops (Left → Right, Top → Bottom, Right → Left, Bottom → Top) until all `N × M` elements are printed.
- **Wave Print:** Go column by column—even columns top-to-bottom, odd columns bottom-to-top.

:::tip
Spiral = 4-side clockwise box; Wave = Even column ↓, Odd column ↑.
:::

### Q3. What is a Jagged Array?

A 2D array where each row can have a different number of columns (e.g., `new int[rows][]`, then allocate each row's column size separately). Always use `arr[i].length` to avoid out-of-bounds errors.

:::tip
Jagged = 2D array with uneven row lengths.
:::

---

<details className="accr">
<summary>Source Image</summary>

![2D Arrays Memory Storage and Traversals](/img/java-codingninja/java/java_interview_qa_simple/13-2d-arrays-memory-storage-and-traversals/java_page-0013.jpg)

</details>