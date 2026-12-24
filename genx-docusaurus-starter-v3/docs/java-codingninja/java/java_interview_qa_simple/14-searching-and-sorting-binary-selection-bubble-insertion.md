---
id: 14-searching-and-sorting-binary-selection-bubble-insertion
title: "Searching and Sorting: Binary, Selection, Bubble, Insertion"
sidebar_label: "Searching and Sorting: Binary, Selection, Bubble, Insertion"
sidebar_position: 14
slug: /java-codingninja/java/java_interview_qa_simple/14-searching-and-sorting-binary-selection-bubble-insertion
description: "Searching and Sorting: Binary, Selection, Bubble, Insertion"
last_update:
  date: 2026-12-24
---

## Searching and Sorting

Binary Search, Selection Sort, Bubble Sort & Insertion Sort

## Binary Search

**Q1. What is the main requirement for Binary Search, and how does it work?**

The array must be sorted. Compare target `x` with `arr[mid]` : if equal return `mid`; if `x < arr[mid]` search left (`end = mid - 1`); else search right (`start = mid + 1`). Each step cuts the search space in half with zero extra space.

```cpp
while (start <= end) {
    int mid = (start + end) / 2;
    if (arr[mid] == x) return mid;
    else if (x < arr[mid]) end = mid - 1;
    else start = mid + 1;
}
```

:::tip
Must be sorted → check mid → cut half every step.
:::

---

## Selection, Bubble & Insertion Sort

**Q2. Explain Selection Sort, Bubble Sort, and Insertion Sort in one line each.**

- **Selection Sort:** Find the smallest unsorted element and swap it to the front.
- **Bubble Sort:** Compare adjacent elements and swap if wrong—the largest element bubbles to the end each pass.
- **Insertion Sort:** Like sorting playing cards—pick the next element (`key`), shift larger sorted elements right, and drop `key` in place.

:::tip
Selection = pick min; Bubble = swap neighbors; Insertion = sort cards in hand.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Searching and Sorting: Binary, Selection, Bubble, Insertion](/img/java-codingninja/java/java_interview_qa_simple/14-searching-and-sorting-binary-selection-bubble-insertion/java_page-0014.jpg)

</details>