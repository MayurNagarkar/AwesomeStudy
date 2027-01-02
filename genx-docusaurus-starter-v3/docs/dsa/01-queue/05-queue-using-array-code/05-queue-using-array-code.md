---
id: 05-queue-using-array-code
title: "Queue Using Array Code"
sidebar_label: "Queue Using Array Code"
sidebar_position: 5
slug: /dsa/01-queue/05-queue-using-array-code
description: "Section8"
last_update:
  date: 2027-01-02
---

# Queue Using Array Code

```java title="QueueUsingArray.java"
public class QueueUsingArray {
  private int data[];
  private int front; // index of the element at front of the queue
  private int rear; // index of the element at rear of the queue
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
    // no room for another element
    if (size == data.length) {
      throw new Exception("Queue is full");
    }

    if (size == 0) {
      front = 0;
    }

    rear++;
    data[rear] = elem;
    size++;
  }

  public int front() throws Exception {
    if (size == 0) {
      throw new Exception("Queue is empty");
    } 

    return data[front];
  }

  public int dequeue() throws Exception {
    if (size == 0) { // eg: size=1
      throw new Exception("Queue is empty");
    } 

    int temp = data[front];
    front++;
    size--; // eg: size=1; 1-- = 0

    if (size == 0) { // eg: size=0
      front = -1;
      rear = -1;
    }

    return temp;
  }
}
```

---

<details className="accr">
<summary>Source Image</summary>

![Queue Using Array Code](/img/dsa/01-queue/05-queue-using-array-code/05-queue-using-array-code.jpg)

</details>
