---
id: 04-queue-using-array-explain
title: "Queue Using Array Explain"
sidebar_label: "Queue Using Array Explain"
sidebar_position: 4
slug: /dsa/01-queue/04-queue-using-array-explain
description: "Queue Using Array Explain"
last_update:
  date: 2027-01-02
---

## Queue Using Array Explain

```java title="QueueUsingArray.java"
public class QueueUsingArray {
  private int data[];
  private int front; // index of the element at front of the queue
  private int rear; // index of the element at  rear of the queue
  private int size;

  public QueueUsingArray(int capacity) {
    data = new int[capacity];
    front = -1;
    rear = -1;
  }

  public int size() {
    return size;
  }

  public int isEmpty() {
    return size===0;
  }

  public void enqueue(int elem) {
  }

  public int front() {
  }

  public int dequeue() {
  }
}
```

<img src="/img/dsa/01-queue/04-queue-using-array-explain/04-queue-using-array-explain-img-01.jpg" alt="Queue Using Array Explain — image 1" width="600"/>
---

<details className="accr">
<summary>Source Image</summary>

![Queue Using Array Explain](/img/dsa/01-queue/04-queue-using-array-explain/04-queue-using-array-explain.jpg)

</details>
