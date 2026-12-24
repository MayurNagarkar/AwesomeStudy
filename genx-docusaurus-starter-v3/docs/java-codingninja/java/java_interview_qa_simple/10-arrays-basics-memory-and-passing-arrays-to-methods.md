---
id: 10-arrays-basics-memory-and-passing-arrays-to-methods
title: "Arrays Basics, Memory and Passing Arrays to Methods"
sidebar_label: "Arrays Basics, Memory and Passing Arrays to Methods"
sidebar_position: 10
slug: /java-codingninja/java/java_interview_qa_simple/10-arrays-basics-memory-and-passing-arrays-to-methods
description: "Arrays Basics, Memory and Passing Arrays to Methods"
last_update:
  date: 2026-12-24
---

## Arrays I | Declaration, 0-Based Indexing, For-Each, Heap Memory, GC & Passing Arrays

## Array Basics & Memory

### Q1. What is an array, and what is the difference between declaring and creating one?

An array holds a fixed number of elements of the same type (size can't change later). Declaring (`int[] arr;`) only creates a reference; creating (`arr = new int[20];`) allocates memory on the **heap**.

:::tip
Fixed size, same type, stored on the heap.
:::

### Q2. How are arrays indexed, and what is the limitation of the for-each loop?

Indexes start at **0** and end at `n - 1`; going out of bounds throws `ArrayIndexOutOfBoundsException`. The for-each loop (`for (int x : arr)`) is only for reading/traversing—you cannot modify array elements with it.

:::tip
0 to n-1; for-each = read-only traversal.
:::

### Q3. What happens when you reassign an array reference (`arr = arr1`)?

Both variables now point to `arr1`'s array. If nothing points to `arr`'s old array anymore, Java's **Garbage Collector** frees that unused heap memory.

:::tip
No reference left → Garbage Collector cleans it up.
:::

## Passing Arrays to Methods

### Q4. If Java is Pass-by-Value, why do array changes inside a method affect main()?

Because Java passes a copy of the array's memory address (reference). Both `main()` and the method point to the **exact same array on the heap**, so changing `arr[i]++` updates the original array (`{1,2,3,4,5}` becomes `{2,3,4,5,6}`).

:::tip
Copy of address → points to the same heap array.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Arrays Basics, Memory and Passing Arrays to Methods](/img/java-codingninja/java/java_interview_qa_simple/10-arrays-basics-memory-and-passing-arrays-to-methods/java_page-0010.jpg)

</details>