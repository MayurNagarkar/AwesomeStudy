---
id: 07-patterns-i-3-step-framework-pyramid-patterns
title: "Patterns I: 3-Step Framework & Pyramid Patterns"
sidebar_label: "Patterns I: 3-Step Framework & Pyramid Patterns"
sidebar_position: 7
slug: /java-codingninja/java/java_interview_qa_simple/07-patterns-i-3-step-framework-pyramid-patterns
description: "Patterns I: 3-Step Framework & Pyramid Patterns"
last_update:
  date: 2026-12-24
---

## Pattern Logic

### Q1. What are the 3 questions to answer before coding any pattern?

1. **How many rows?** (Outer loop)
2. **How many columns in row `i`?** (Inner loop)
3. **What to print at each spot?** (Star, number, or space)

Use `print()` inside the inner loop and `println()` at the end of each row.

:::tip
Rows (outer) -> Columns (inner) -> What to print.
:::

### Q2. What are the formulas for a centered Pyramid Pattern?

For row `i` (from `1` to `size`): print `size - i` spaces, then print `2 * i - 1` stars or numbers.

```java
for (int i = 1; i <= size; i++) {
    for (int j = 1; j <= size - i; j++) System.out.print(" ");
    for (int k = 1; k <= 2 * i - 1; k++) System.out.print(k + " ");
    System.out.println();
}
```

:::tip
Pyramid = `(size - i)` spaces + `(2*i - 1)` items.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Patterns I: 3-Step Framework & Pyramid Patterns](/img/java-codingninja/java/java_interview_qa_simple/07-patterns-i-3-step-framework-pyramid-patterns/java_page-0007.jpg)

</details>