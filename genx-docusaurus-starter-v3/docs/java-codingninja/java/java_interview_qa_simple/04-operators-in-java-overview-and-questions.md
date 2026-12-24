---
id: 04-operators-in-java-overview-and-questions
title: "Operators in Java Overview and Questions"
sidebar_label: "Operators in Java Overview and Questions"
sidebar_position: 4
slug: /java-codingninja/java/java_interview_qa_simple/04-operators-in-java-overview-and-questions
description: "Operators in Java Overview and Questions"
last_update:
  date: 2026-12-24
---

## Arithmetic, Assignment & Precedence

### Q1. How does '+' work differently for numbers vs. Strings?
With numbers, `+` adds them (`4 + 5 = 9`). With Strings, it joins (concatenates) them (`"hello" + "world" = "helloworld"`).

:::tip
Numbers = add; Strings = join.
:::

### Q2. What is the difference between '/' and '%'?
`/` gives the quotient (`10 / 2 = 5`), while `%` (modulo) gives the remainder (`10 % 3 = 1`).

:::tip
/ = divide; % = remainder.
:::

### Q3. What is operator precedence, and what does '2 + 5 * 4' print?
Precedence decides which operator runs first. Multiplication beats addition, so `5 * 4 = 20` runs first, then `2 + 20 = 22`. Assignment operators (`=, +=`) run right-to-left.

:::tip
Multiply/Divide before Add/Subtract; Assignment goes right-to-left.
:::

## Type Casting

### Q4. What is the difference between Implicit and Explicit Type Casting?
- **Implicit (Widening):** Small type → Big type (`int` to `double`). Done automatically by Java, no data loss.
- **Explicit (Narrowing):** Big type → Small type (`double` to `int`). Done manually like `(int) 10.5`, may lose decimals.

:::tip
Small → Big = Automatic (safe). Big → Small = Manual (can lose data).
:::

---

## Unary, Bitwise, Relational & Logical

### Q5. What is the difference between `a++` (post-increment) and `++a` (pre-increment)?
`a++` uses the old value first, then adds 1. `++a` adds 1 first, then uses the new value. Same rule for `a--` and `--a`.

:::tip
++a = add then use; a++ = use then add.
:::

### Q6. Briefly explain Bitwise operators (`&, |, <<, >>`).
- `&` (AND): 1 only if both bits are 1 (`5 & 3 = 1`).
- `|` (OR): 1 if at least one bit is 1 (`5 | 3 = 7`).
- `<<` (Left Shift): Multiplies by 2 to the shift (`5 << 2 = 20`).
- `>>` (Right Shift): Divides by 2 to the shift (`16 >> 2 = 4`).

:::tip
Left shift multiplies by 2; right shift divides by 2.
:::

### Q7. What do Relational and Logical operators return?
Both return a boolean (`true` or `false`). Relational operators compare values (`==, !=, >, <, >=, <=`). Logical `&&` needs both true; `||` needs at least one true; `!` flips true/false.

:::tip
&& = both true; || = any one true; ! = flip.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Operators in Java Overview and Questions](/img/java-codingninja/java/java_interview_qa_simple/04-operators-in-java-overview-and-questions/java_page-0004.jpg)

</details>