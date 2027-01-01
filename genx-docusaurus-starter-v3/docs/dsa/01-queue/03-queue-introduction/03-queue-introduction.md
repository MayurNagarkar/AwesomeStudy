---
id: 03-queue-introduction
title: "Queue Introduction - III"
sidebar_label: "Queue Introduction - III"
sidebar_position: 3
slug: /dsa/01-queue/03-queue-introduction
description: "Queue Introduction - III"
last_update:
  date: 2027-01-01
---

## Queue Introduction - III

- **What is a Queue?**
  - A queue is a data structure—think of it like a line of people waiting for a bus.
  - It’s an abstract concept, meaning we focus on what it does, not how it does it.

- **Queue vs. Stack:**
  - **Stack:** Last In First Out (LIFO) – like a stack of plates, you add and remove from the top.
  - **Queue:** First In First Out (FIFO) – like a real-world queue/line, first person in is the first out.

- **Main Operations on a Queue:**
  - **enqueue(item):** Add something to the back (rear) of the queue.
  - **dequeue():** Remove something from the front of the queue.
  - **front():** Look at the front item without removing it.
  - **size():** How many items are in the queue.
  - **isEmpty():** Check if the queue is empty.

```java title="Queue.java"
import java.util.Queue;
import java.util.LinkedList;

Queue<Integer> queue = new LinkedList<>();

queue.add(10);  // Adds 10 to the rear
queue.add(20);

int removed = queue.remove();  // Removes from front (removes 10)
System.out.println(removed);   // Prints 10

int first = queue.peek(); // Gets the front element (20), doesn’t remove
System.out.println(first);

System.out.println(queue.size());   // Number of elements
System.out.println(queue.isEmpty()); // true/false
```

---

<details className="accr">
<summary>Source Image</summary>

![Queue Introduction](/img/dsa/01-queue/03-queue-introduction/03-queue-introduction.jpg)

</details>
