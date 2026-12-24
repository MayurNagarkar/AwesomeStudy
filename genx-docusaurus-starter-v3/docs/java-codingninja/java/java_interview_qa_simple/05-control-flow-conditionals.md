---
id: 05-control-flow-conditionals
title: "Control Flow - Conditionals"
sidebar_label: "Control Flow - Conditionals"
sidebar_position: 5
slug: /java-codingninja/java/java_interview_qa_simple/05-control-flow-conditionals
description: "Control Flow - Conditionals"
last_update:
  date: 2026-12-24
---

## Control Flow — Conditionals

*if, if-else, if-else-if, switch Statement & Ternary Operator*

## if, if-else & switch

### Q1. When do you use if, if-else, and if-else-if?

- `if`: Run code only when one condition is true.
- `if-else`: Handle both true and false cases (e.g., even vs. odd).
- `if-else-if`: Check multiple conditions one by one in order.

**Best practice:** Always use curly braces `{}` even for single lines.

:::tip
`if` = 1 path; `if-else` = 2 paths; `if-else-if` = many paths.
:::

### Q2. How does a switch statement work, and what happens if you forget 'break'?

`switch` checks one expression against multiple `case` labels. If a match is found, it runs that block until it hits `break`. If you forget `break`, execution **falls through** and runs the next cases too! `default` runs if nothing matches.

:::tip
No break = fall-through into the next case.
:::

---

## Ternary Operator

### Q3. How does the ternary operator work, and how do you find the max of 3 numbers with it?

It's a one-line `if-else`: `condition ? valueIfTrue : valueIfFalse`.

```cpp
int max = (x > y) ? ((x > z) ? x : z) : ((y > z) ? y : z);
```

:::tip
`condition ? yesValue : noValue`
:::

---

<details className="accr">
<summary>Source Image</summary>

![Control Flow - Conditionals](/img/java-codingninja/java/java_interview_qa_simple/05-control-flow-conditionals/java_page-0005.jpg)

</details>