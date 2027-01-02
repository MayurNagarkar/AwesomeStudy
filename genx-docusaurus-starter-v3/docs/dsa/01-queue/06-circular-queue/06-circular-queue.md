---
id: 06-circular-queue
title: "Circular Queue"
sidebar_label: "Circular Queue"
sidebar_position: 6
slug: /dsa/01-queue/06-circular-queue
description: "Section8"
last_update:
  date: 2027-01-02
---

## Circular Queue

- **Queue with Array:**
  - A queue is a linear data structure that follows First-In-First-Out (FIFO) order.
  - When implemented using an array, you keep track of two pointers: front and rear.

- **Issue with Simple Queue**
  - If you remove elements from the front, their array positions become unused.
  - If you try to insert more elements after the array looks full (even with empty spots at the front), you may get an “array index out of bound” error.

- **Circular Queue Concept**
  - To solve the problem above, the queue is made “circular”.
  - When the rear pointer reaches the end of the array, it wraps around and starts from the beginning, reusing empty spots.

- **Key Operations:**
  - Use modulo operator (%) to keep pointers within bounds:
  - `num1 % num2` can produce **any integer from `0` up to `num2 - 1`**

```java title="CircularQueue.java"
rear = (rear + 1) % data.length
front = (front + 1) % data.length
```

---

```javascript title="QueueUsingArray.js"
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

    // rear++;
    // if (rear == data.length) {
    //   rear = 0;
    // }

    rear = (rear + 1) % data.length;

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
    // front++;
    // if (front == data.length) {
    //   front = 0;
    // }

    front = (front + 1) % data.length;

    size--; // eg: size=1; 1-- = 0

    if (size == 0) { // eg: size=0
      front = -1;
      rear = -1;
    }

    return temp;
  }
}
```
![Circular Queue 2](/img/dsa/01-queue/06-circular-queue/06-circular-queue-2.jpg)

---

<details className="accr">
<summary>Source Image</summary>

![Circular Queue](/img/dsa/01-queue/06-circular-queue/06-circular-queue.jpg)

</details>
