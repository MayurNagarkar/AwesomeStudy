---
id: 02-introduction-to-java-basics-and-history
title: "Introduction to Java Basics and History"
sidebar_label: "Introduction to Java Basics and History"
sidebar_position: 2
slug: /java-codingninja/java/java_interview_qa_simple/02-introduction-to-java-basics-and-history
description: "Introduction to Java Basics and History"
last_update:
  date: 2026-12-24
---

## Java Basics & History

### Q1. How did programming languages evolve?

Early computers (ENIAC, UNIVAC) needed physical rewiring. In the 1950s, Assembly made machine code readable, followed by high-level languages like FORTRAN (science) and COBOL (business). The 1960s brought BASIC and ALGOL, the 1970s brought C, and later Python, Java, and Ruby made coding readable and object-oriented.

:::tip
Rewiring → Assembly → FORTRAN/COBOL → C → Java/Python.
:::

### Q2. Who created Java, when, and what was it first used for?

**James Gosling** and his team at **Sun Microsystems** (later bought by Oracle) released Java in **1995**. At first, it was built for small browser programs called applets.

:::tip
1995, James Gosling, Sun Microsystems, Applets.
:::

### Q3. What does 'Write Once, Run Anywhere' (WORA) mean?

You write Java code once and run it on any operating system (Windows, Mac, Linux). The Java compiler turns your code into **bytecode**, and any machine with a **JVM** can run that bytecode.

:::tip
Java → Bytecode → Runs on any JVM.
:::

### Q4. What are the big milestones in Java's history?

- **Java 2 (SE/EE):** Added Swing (GUI), Collections, and enterprise tools.
- **OpenJDK:** Made Java open-source.
- **Android:** Java became the main language for Android apps.
- **Java 8:** Added Lambdas and Stream API.
- **Java 9:** Added Modules (JPMS). Today Java powers cloud and microservices.

:::tip
Java 2 (Collections) → OpenJDK → Android → Java 8 (Lambdas) → Java 9 (Modules).
:::

## Compilation, JRE vs JDK

### Q5. How does a Java program compile and run?

1. Save code in a `.java` file (e.g., `HelloWorld.java`).
2. Compile with `javac HelloWorld.java` — this creates a `HelloWorld.class` bytecode file.
3. Run with `java HelloWorld` — the JVM loads the class and runs `main()`.

:::tip
Write (`.java`) → `javac` (`.class` bytecode) → `java` (JVM runs it).
:::

---

## Compilation, JRE vs JDK (Cont.)

### Q6. What is the difference between JRE and JDK?

- **JRE (Java Runtime Environment):** Only for **running** Java apps. Contains JVM + standard libraries.
- **JDK (Java Development Kit):** For **writing** and compiling Java apps. Contains the full **JRE + compiler (`javac`) + debugger/tools**.

:::tip
JRE = Run only. JDK = JRE + Dev tools (so installing JDK gives you both).
:::

## Program Anatomy, Comments & Errors

### Q7. Explain 'public static void main(String[] args)' in simple words.

- `public`: Anyone (including the JVM) can call it.
- `static`: Runs without creating an object first.
- `void`: Returns nothing.
- `main`: Starting point of the program.
- `String[] args`: Holds command-line inputs.

:::tip
Public (open) + Static (no object) + Void (no return) + Main (start).
:::

### Q8. What are the two types of comments in Java?

**Single-line** (`//`) and **Multi-line** (`/* ... */`). The compiler ignores them, so they don't affect how the program runs.

:::tip
`//` for one line, `/* */` for many lines.
:::

### Q9. What are the 3 types of errors in Java?

| Error | When It happens | Example |
| --- | --- | --- |
| **Syntax Error** | At compile time | Missing semicolon `;` |
| **Runtime Error (Exception)** | While running | Dividing by zero (handle with `try-catch`) |
| **Logic Error** | Runs fine, wrong output | Wrong formula (hardest to spot!) |

:::tip
Syntax = won't compile; Runtime = crashes; Logic = wrong answer.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Introduction to Java Basics and History](/img/java-codingninja/java/java_interview_qa_simple/02-introduction-to-java-basics-and-history/java_page-0002.jpg)

</details>