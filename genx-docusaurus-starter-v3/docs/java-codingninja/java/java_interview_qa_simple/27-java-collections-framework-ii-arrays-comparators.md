---
id: 27-java-collections-framework-ii-arrays-comparators
title: "Java Collections Framework II: Arrays & Comparators"
sidebar_label: "Java Collections Framework II: Arrays & Comparators"
sidebar_position: 27
slug: /java-codingninja/java/java_interview_qa_simple/27-java-collections-framework-ii-arrays-comparators
description: "Java Collections Framework II: Arrays & Comparators"
last_update:
  date: 2026-12-24
---

## Java Collections Framework II

*Arrays Utility, Comparator, StringBuilder, Pair, First/Last Occurrence & Time-Based KV Store*

## Arrays, Comparators & Problems

### Q1. How do you sort an `Integer[]` array in descending order in Java?

Use `Arrays.sort(arr, Collections.reverseOrder())` or a **Lambda Comparator**: `Arrays.sort(arr, (a, b) -> b - a)` (you can also write a custom `Comparator` class).

:::tip
Descending lambda: `(a, b) -> b - a`.
:::

---

### Q2. How do you find First & Last Occurrence in a sorted array in `O(log N)`?

Run two Binary Searches (`O(log N)` time, `O(1)` space): for **First**, keep going left when you find `X` (stop when `mid == 0` or `arr[mid-1] < X`); for **Last**, keep going right (stop when `mid == n-1` or `arr[mid+1] > X`).

:::tip
Found `X`? Keep searching left for First, right for Last.
:::

---

### Q3. How do you design a Time-Based Key-Value Store (`setKey` / `getValue`)?

Use a `HashMap<String, List/TreeSet<Node(val, timestamp)>>`. `setKey` appends the entry in `O(1)`. Since timestamps increase strictly, `getValue` uses **Binary Search** (`O(log N)`) to find the largest `timestamp <= targetTimestamp`.

:::tip
HashMap + Binary Search on timestamps → `O(log N)` get.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Java Collections Framework II: Arrays & Comparators](/img/java-codingninja/java/java_interview_qa_simple/27-java-collections-framework-ii-arrays-comparators/java_page-0027.jpg)

</details>