---
id: 07-understanding-promise-object-resolve-reject-then-and-catch
title: "Understanding Promise Object, resolve, reject, then, and catch"
sidebar_label: "Understanding Promise Object, resolve, reject, then, and catch"
sidebar_position: 7
slug: /react/section3a/essential-asynchronous-javascript/07-understanding-promise-object-resolve-reject-then-and-catch
description: "Understanding Promise Object, resolve, reject, then, and catch"
last_update:
  date: 2026-12-19
---

## Understanding Promise Object, resolve, reject, then, and catch

## Promise Lifecycle Examples

### 1. Pending Promise (No Resolution)

```javascript
console.log('1. Before promise creation');

const p = new Promise((resolve, reject) => {
  console.log('2a. Inside executor (runs synchronously!)');

  // We do nothing here

  console.log('2b. Inside executor end');
});

console.log('p ->', p);
// Output: Promise { <pending> }

console.log('3. After promise creation');
```

**Output:**
```text
1. Before promise creation
2a. Inside executor (runs synchronously!)
2b. Inside executor end
p -> Promise { <pending> }
3. After promise creation
```

---

### 2. Fulfilled Promise (`resolve`)

```javascript
console.log('1. Before promise creation');

const p = new Promise((resolve, reject) => {
  console.log('2a. Inside executor (runs synchronously!)');

  resolve('success_value');

  console.log('2b. Inside executor end');
});

console.log('p ->', p);
// Output: Promise { <fulfilled>: 'success_value' }

console.log('3. After promise creation');
```

**Output:**
```text
1. Before promise creation
2a. Inside executor (runs synchronously!)
2b. Inside executor end
p -> Promise { <fulfilled>: 'success_value' }
3. After promise creation
```

---

### 3. Rejected Promise (`reject`)

```javascript
console.log('1. Before promise creation');

const p = new Promise((resolve, reject) => {
  console.log('2a. Inside executor (runs synchronously!)');

  reject('failed_value');

  console.log('2b. Inside executor end');
});

console.log('p ->', p);
// Output: Promise { <rejected>: 'failed_value' }

console.log('3. After promise creation');

p.catch(err => {}); // avoids unhandled rejection
```

**Output:**
```text
1. Before promise creation
2a. Inside executor (runs synchronously!)
2b. Inside executor end
p -> Promise { <rejected>: 'failed_value' }
3. After promise creation
```

---

## Synchronous vs Asynchronous Execution

```text
const p = new Promise(executor).then(callback);
                          │                │
                     Synchronous      Asynchronous
```

- `resolve(...)` $\rightarrow$ does not return anything $\rightarrow$ only sets state to **`fulfilled`** + stores `success_result` inside Promise object `p`
- `reject(...)` $\rightarrow$ does not return anything $\rightarrow$ only sets state to **`rejected`** + stores `failed_result` inside Promise object `p`

---

## Internal Structure of a Promise

```javascript
Promise {
  [[PromiseState]]: "pending" | "fulfilled" | "rejected",
  [[PromiseResult]]: undefined | value | error,
  [[PromiseFulfillReactions]]: [], // Callbacks waiting for success (fulfilled) to get pushed to Microtask Queue (.then chain)
  [[PromiseRejectReactions]]: []   // Callbacks waiting for failure (rejected) to get pushed to Microtask Queue (.catch)
}
```

:::note
`resolve(anotherPromise)` does not fulfill at once; `p` adopts/follows that promise's state.
:::

---

## How `.then(...)` Callbacks Are Handled

1. When you call `p.then(...)`, your callback **does not run immediately** — it gets added to `[[PromiseFulfillReactions]]`.
2. Only once `[[PromiseState]]` transitions to `"fulfilled"` is the callback queued into the **Microtask Queue**.
3. The **Event Loop** moves callbacks from the Microtask Queue to the Call Stack for execution.
4. `p.then(...)` callbacks only execute if the input promise is fulfilled; the promise's `[[PromiseResult]]` is passed as the argument to the `then(...)` callback.

### What if the Promise is already fulfilled when calling `.then()`?

If the promise has already settled to `"fulfilled"`, the callback skips the `[[PromiseFulfillReactions]]` list entirely and is pushed directly into the **Microtask Queue**.

:::tip Key Takeaway
This guarantees that `.then()` callbacks are **always executed asynchronously**, even for promises that are resolved immediately.
:::

---

<details className="accr">
<summary>Source Image</summary>

![Understanding Promise Object, resolve, reject, then, and catch](/img/react/section3a/essential-asynchronous-javascript/07-understanding-promise-object-resolve-reject-then-and-catch/section3a_page-0007.jpg)

</details>
