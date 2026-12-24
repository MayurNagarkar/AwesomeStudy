---
id: 29-recursion-iii-include-exclude-pattern
title: "Recursion III: Include/Exclude Pattern"
sidebar_label: "Recursion III: Include/Exclude Pattern"
sidebar_position: 29
slug: /java-codingninja/java/java_interview_qa_simple/29-recursion-iii-include-exclude-pattern
description: "Recursion III: Include/Exclude Pattern"
last_update:
  date: 2026-12-24
---

## Include/Exclude Recursion Pattern

### Q1. How do you generate all Subsets of an array or Subsequences of a string?

Every element/character has **2 choices**: Include it or Exclude it.

- **Return version (Bottom-up):** Recurse on the rest of the array/string, then double the output array—first copy results without the current item, then copy them with the current item added in front.
- **Print version (Top-down):** Pass an accumulator string `ans` down two calls: `helper(rest, ans + ch)` and `helper(rest, ans)`; print `ans` when input is empty (saves memory).

:::tip
2 choices per item: Include or Exclude (`2^n` total results).
:::

---

### Q2. How does Print Keypad Combinations work?

Peel off the last digit (`input % 10`), look up its 3-4 letters (e.g., `2 -> a,b,c`), and for each letter recursively call `printKeypad(input / 10, letter + output)`. Base case: when `input == 0`, print `output`.

:::tip
Take last digit (`input % 10`) → loop its letters → recurse on `input / 10`.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Recursion III: Include/Exclude Pattern](/img/java-codingninja/java/java_interview_qa_simple/29-recursion-iii-include-exclude-pattern/java_page-0029.jpg)

</details>