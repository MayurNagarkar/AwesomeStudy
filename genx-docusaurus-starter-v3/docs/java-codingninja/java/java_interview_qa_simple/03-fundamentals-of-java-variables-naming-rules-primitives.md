---
id: 03-fundamentals-of-java-variables-naming-rules-primitives
title: "Fundamentals of Java: Variables, Naming Rules, Primitives"
sidebar_label: "Fundamentals of Java: Variables, Naming Rules, Primitives"
sidebar_position: 3
slug: /java-codingninja/java/java_interview_qa_simple/03-fundamentals-of-java-variables-naming-rules-primitives
description: "Fundamentals of Java: Variables, Naming Rules, Primitives"
last_update:
  date: 2026-12-24
---

## Fundamentals of Java | Variables, Naming Rules, 8 Primitives, Literals, Strings & Wrapper Classes

### Variables & Naming

**Q1. What is a variable in Java?**
A variable is just a name given to a memory box that stores a value which can change while the program runs.

:::tip
Variable = named memory box.
:::

**Q2. What are Java's variable naming rules vs. conventions?**
- **Rules:** Case-sensitive, no spaces, cannot be a keyword, must start with a letter, `$`, or `_`.
- **Best Practices:** Always start with a letter, use full words, use `camelCase` for variables (e.g., `gearRatio`), and `ALL_CAPS` for constants (e.g., `NUM_GEARS`).

:::tip
Variables = `camelCase`; Constants = `ALL_CAPS_WITH_UNDERSCORES`.
:::

---

### Data Types & Literals

**Q3. What does 'statically typed' mean, and what are Java's 8 primitive types?**
Statically typed means you must declare a variable's type before using it (like `int age = 25;`).

| Type | Size | What it stores |
| --- | --- | --- |
| `byte` / `short` | 8-bit / 16-bit | Small integers (`-128..127` / `-32,768..32,767`) |
| `int` / `long` | 32-bit / 64-bit | Default integer / very large integers |
| `float` / `double` | 32-bit / 64-bit | Decimal numbers (`double` is default) |
| `boolean` | 1 bit | `true` or `false` |
| `char` | 16-bit Unicode | Single character like `'a'` |

:::tip
4 integers (`byte`, `short`, `int`, `long`) + 2 decimals (`float`, `double`) + `char` + `boolean`.
:::

---

### Data Types & Literals (Continued)

**Q4. Is String a primitive type? What does 'immutable' mean?**
No, `String` is a non-primitive class (object). Immutable means once a String is created, you cannot change its content—any edit creates a new String.

:::tip
String = Object, not primitive; Immutable = cannot be changed.
:::

**Q5. How do you write long, float, hex, binary, and underscore literals?**
Add `L` for long (`100L`), `F` for float (`3.14F`), `0x` for hex, and `0b` for binary. You can put underscores `_` only between digits to make big numbers readable (like `1_000_000`)—never at the start, end, or next to a dot or `L`/`F`.

:::tip
Underscores go ONLY between digits.
:::

---

### Wrapper Classes & Auto-Boxing

**Q6. What are Wrapper Classes and why do we need them?**
Wrapper classes turn the 8 primitives into objects (`Integer`, `Double`, `Boolean`, `Character`, etc.). We need them because: (1) Java Collections only store objects, (2) objects can be `null`, and (3) they give helper methods like `Integer.parseInt()`.

:::tip
Wrapper = Primitive in an Object box (for Collections, nulls, and utility methods).
:::

**Q7. What is Auto-Boxing vs. Auto-Unboxing?**
Auto-boxing automatically converts a primitive to a wrapper object; auto-unboxing converts it back.

```java
Integer num = 10; // Auto-boxing (int -> Integer)
int val = num;     // Auto-unboxing (Integer -> int)
```

:::tip
Boxing = put primitive in object box; Unboxing = take it out.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Fundamentals of Java: Variables, Naming Rules, Primitives](/img/java-codingninja/java/java_interview_qa_simple/03-fundamentals-of-java-variables-naming-rules-primitives/java_page-0003.jpg)

</details>