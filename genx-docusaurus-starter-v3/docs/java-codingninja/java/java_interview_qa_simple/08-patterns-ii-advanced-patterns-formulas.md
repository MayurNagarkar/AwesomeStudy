---
id: 08-patterns-ii-advanced-patterns-formulas
title: "Patterns II Advanced Patterns Formulas"
sidebar_label: "Patterns II Advanced Patterns Formulas"
sidebar_position: 8
slug: /java-codingninja/java/java_interview_qa_simple/08-patterns-ii-advanced-patterns-formulas
description: "Patterns II Advanced Patterns Formulas"
last_update:
  date: 2026-12-24
---

## Patterns II (Advanced Patterns) | Character Patterns, Inverted Triangles & Mirror Image Patterns

## Advanced Pattern Formulas

### Q1. How do you print character patterns like 'aaaa/bbbb' vs 'abcd/bcde'?

Start each row with `char ch = (char)('a' + i);` (for 0-indexed row `i`). For `aaaa/bbbb`, print `ch` without changing it. For `abcd/bcde`, add `ch++` inside the inner loop.

:::tip
`(char)('a' + i)` sets row start; `ch++` shifts across columns.
:::

### Q2. What are the loop formulas for Inverted Triangle and Mirror Image patterns?

- **Inverted Stars**: Outer loop goes `N` down to `1`; inner loop prints `i` stars.
- **Indented Inverted Numbers**: Spaces `1..(i-1)`, then numbers `1..(N-i+1)`.
- **Mirror Image / Right-Aligned Triangle**: Spaces `1..(N-i)`, then stars/numbers `1..i`.

:::tip
Mirror image = `(N - i)` spaces + `i` items.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Patterns II Advanced Patterns Formulas](/img/java-codingninja/java/java_interview_qa_simple/08-patterns-ii-advanced-patterns-formulas/java_page-0008.jpg)

</details>