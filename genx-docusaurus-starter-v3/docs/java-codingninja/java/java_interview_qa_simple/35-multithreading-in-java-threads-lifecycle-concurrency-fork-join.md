---
id: 35-multithreading-in-java-threads-lifecycle-concurrency-fork-join
title: "Multithreading in Java: Threads, Lifecycle, Concurrency & Fork/Join"
sidebar_label: "Multithreading in Java: Threads, Lifecycle, Concurrency & Fork/Join"
sidebar_position: 35
slug: /java-codingninja/java/java_interview_qa_simple/35-multithreading-in-java-threads-lifecycle-concurrency-fork-join
description: "Multithreading in Java: Threads, Lifecycle, Concurrency & Fork/Join"
last_update:
  date: 2026-12-24
---

## Multithreading in Java

## Threads, Lifecycle & Runnable vs. Thread

:::info Q1. What is a Thread, and what are the 5 states of a Java Thread?
A thread is the smallest lightweight unit of execution; multiple threads inside one process **share the same memory** (unlike separate processes).

**Lifecycle:** `New (created)` → `Runnable (start() called, waiting for CPU)` → `Running (executing run())` → `Blocked/Waiting (waiting for lock/I/O/wait()/join())` → `Terminated/Dead (finished, cannot restart)`.

**Tip:** New → Runnable → Running ↔ Waiting → Dead.
:::

:::info Q2. Why is implementing Runnable preferred over extending Thread?
Because Java only allows single class inheritance—**implementing Runnable** lets your class still extend another parent class, and cleanly separates the task (`run()`) from the thread running it.

**Tip:** Runnable = keeps inheritance free + separates task from thread.
:::

## Concurrency, Parallelism & Fork/Join

:::info Q3. What is the difference between Concurrency and Parallelism?
**Concurrency** is managing multiple tasks (even on 1 CPU core by switching fast). **Parallelism** is truly running multiple tasks at the exact same instant on multiple CPU cores. All parallel programs are concurrent, but not all concurrent programs are parallel.

**Tip:** Concurrency = juggling tasks (1+ cores); Parallelism = running simultaneously (multi-core).
:::

:::info Q4. Name Java's key synchronization tools and the Fork/Join Framework.
**Sync tools:** `synchronized` (one thread at a time), `volatile` (reads/writes directly to main memory), `wait()/notify()`, `ReentrantLock`, `Executors`, and `ConcurrentHashMap`.

**Fork/Join:** Splits recursive divide-and-conquer tasks across cores using `ForkJoinPool` (work-stealing), `RecursiveTask` (returns result), `RecursiveAction` (void), `fork()`, and `join()`.

**Tip:** `synchronized` = mutual exclusion; `volatile` = memory visibility; Fork/Join = parallel divide-and-conquer.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Multithreading in Java: Threads, Lifecycle, Concurrency & Fork/Join](/img/java-codingninja/java/java_interview_qa_simple/35-multithreading-in-java-threads-lifecycle-concurrency-fork-join/java_page-0035.jpg)

</details>