# Priority Queue (Max-Priority) — Built on a Max-Heap

## What is a Priority Queue?

Think of a hospital emergency room. Patients don't get treated in the order they arrive — the most critical patient always goes first. That's a **priority queue**: every item has a **value** (the patient) and a **priority** (how urgent), and the **highest priority always comes out first**.

---

## How Does a Max-Heap Help?

A max-heap is a binary tree (stored as a flat array) where **every parent is bigger than its children**. This means the **largest item is always at index 0** — exactly what we need! We never have to search the whole array to find the most important item.

### Array-to-Tree Mapping

For any node at index `i`:

| Relationship | Formula               |
| ------------ | --------------------- |
| Left child   | `2 * i + 1`           |
| Right child  | `2 * i + 2`           |
| Parent       | `Math.floor((i-1)/2)` |

---

## The 4 Key Operations

| Operation                  | What it does                                     | How it works                                                |
| -------------------------- | ------------------------------------------------ | ----------------------------------------------------------- |
| `enqueue(value, priority)` | Add a new item                                   | Push to end of array, then **bubble up**                    |
| `dequeue()`                | Remove & return the highest-priority item        | Save index 0, move last item to index 0, then **sift down** |
| `peek()`                   | Look at the highest-priority item (don't remove) | Just return index 0                                         |
| `isEmpty()`                | Check if the queue is empty                      | Check array length                                          |

---

## The Two Core Movements

### 1. Bubble Up (used after adding an item)

You just added an item at the **end** of the array. Now you need to move it up to its correct position.

**Steps:**

1. Compare the new item with its **parent** (parent index = `Math.floor((i - 1) / 2)`).
2. If the new item has a **higher priority** than its parent → **swap them**.
3. Keep going up until the parent is bigger or you reach the root (index 0).

**Visual example:**

```
Before bubble up:        After bubble up:
      5                       10
     / \                     / \
    3   7        →          3   5
   /                       /
  10 ← new item          7
```

### 2. Sift Down (used after removing the top item)

You moved the **last** item to index 0 (the top). It's probably too small to be there, so you push it down.

**Steps:**

1. Compare the item with its **children** (left = `2*i + 1`, right = `2*i + 2`).
2. If a child has a **higher priority** → **swap with the larger child**.
3. Keep going down until no child is bigger.

**Visual example:**

```
Before sift down:        After sift down:
      2 ← moved here           8
     / \                       / \
    8   5        →            2   5
```

---

## Step-by-Step: How `enqueue` Works

```
Queue: empty
heap = []

enqueue("Low task", 1)
→ heap = [{ value: "Low task", priority: 1 }]
→ Only one item, nothing to bubble up.

enqueue("High task", 10)
→ heap = [{ value: "Low task", priority: 1 }, { value: "High task", priority: 10 }]
→ Bubble up: 10 > 1, so swap them.
→ heap = [{ value: "High task", priority: 10 }, { value: "Low task", priority: 1 }]

enqueue("Medium task", 5)
→ heap = [..., { value: "Medium task", priority: 5 }]
→ Bubble up: parent is index 0 (priority 10). 5 < 10, so stop.
→ heap = [
    { value: "High task",   priority: 10 },
    { value: "Low task",    priority: 1  },
    { value: "Medium task", priority: 5  }
  ]
```

---

## Step-by-Step: How `dequeue` Works

```
heap = [
  { value: "High task",   priority: 10 },
  { value: "Low task",    priority: 1  },
  { value: "Medium task", priority: 5  }
]

dequeue()
→ Save top: { value: "High task", priority: 10 }
→ Move last item to top:
  heap = [
    { value: "Medium task", priority: 5 },
    { value: "Low task",    priority: 1 }
  ]
→ Sift down: left child priority is 1. 5 > 1, so stop.
→ Return: { value: "High task", priority: 10 }
```

---

## Usage Example

```javascript
import { PriorityQueue } from "./priorityQueue.js";

const pq = new PriorityQueue();

pq.enqueue("Low priority task", 1);
pq.enqueue("High priority task", 10);
pq.enqueue("Medium task", 5);

pq.peek(); // → { value: "High priority task", priority: 10 }
pq.dequeue(); // → { value: "High priority task", priority: 10 }
pq.dequeue(); // → { value: "Medium task",        priority: 5  }
pq.dequeue(); // → { value: "Low priority task",  priority: 1  }
```

---

## How to Implement It Yourself (Recipe)

If you want to write a priority queue from scratch, follow these steps:

1. **Create a class** with `this.heap = []` (an empty array).
2. **`enqueue(value, priority)`**: create an object `{ value, priority }`, push it to the end of the array, then call `_bubbleUp` on the last index.
3. **`_bubbleUp(i)`**: compare with parent, swap if your priority is bigger, move up — loop until done.
4. **`dequeue()`**: save `heap[0]`, replace it with `heap.pop()` (the last item), then call `_siftDown(0)`.
5. **`_siftDown(i)`**: compare with children, swap with the larger child if it has a higher priority, move down — loop until done.
6. **`peek()`**: just return `heap[0]`.

That's it — just **two movements** (bubble up and sift down) keep the array organized so the highest-priority item is always on top!

---

## Time Complexity

| Operation | Time Complexity |
| --------- | --------------- |
| `enqueue` | O(log n)        |
| `dequeue` | O(log n)        |
| `peek`    | O(1)            |
| `isEmpty` | O(1)            |

Both `enqueue` and `dequeue` traverse the height of the tree, which is `log n` levels for `n` items. `peek` and `isEmpty` just look at one value, so they're instant.

---

## Full Implementation in Plain English

Below is the entire Priority Queue implementation described step by step in plain English, so you can understand exactly what every piece does and rewrite it in any language.

---

### 1. Setting Up the Class

When we create a new Priority Queue, we just prepare an empty list (array) called `heap`. This list will hold all our items. Each item is a pair: a **value** (the data) and a **priority** (a number).

---

### 2. `size()` — How many items are in the queue?

Simply return how many items are in the `heap` list.

---

### 3. `isEmpty()` — Is the queue empty?

Check if the number of items in the `heap` list is zero. If yes, return true. Otherwise, return false.

---

### 4. `peek()` — What is the most important item?

- First, check if the queue is empty. If it is, return nothing (null).
- If the queue is not empty, the most important item is always sitting at the very first position (index 0) of the list. Return it without removing it.

---

### 5. `enqueue(value, priority)` — Add a new item

This is how we add a new item to the queue:

1. **Create the item**: bundle the `value` and `priority` together into one object.
2. **Add it to the end**: push the item to the last position of the `heap` list.
3. **Fix the order (bubble up)**: the item we just added might have a higher priority than items above it. So we call the bubble-up process starting from the last position to move it up to where it belongs.

---

### 6. `dequeue()` — Remove and return the most important item

This is how we remove the highest-priority item:

1. **Check if empty**: if the queue is empty, return nothing (null).
2. **Only one item?**: if there's just one item, remove it from the list and return it. Done.
3. **Save the top**: the item at position 0 is the most important one. Save it — we'll return it later.
4. **Move the last item to the top**: take the very last item in the list, remove it from the end, and place it at position 0.
5. **Fix the order (sift down)**: the item we just moved to the top probably doesn't belong there (its priority might be too low). So we call the sift-down process starting from position 0 to push it down to where it belongs.
6. **Return the saved item**: give back the highest-priority item we saved in step 3.

---

### 7. `_bubbleUp(i)` — Move an item UP to its correct position

This process takes an item at position `i` and moves it upward through the list until it finds its correct spot.

1. **Start a loop** that keeps running as long as we haven't reached position 0 (the top).
2. **Find the parent**: the parent of any position `i` is at position `Math.floor((i - 1) / 2)`. This is just a formula that comes from how binary trees are stored in arrays.
3. **Compare priorities**: look at the parent's priority and the current item's priority.
   - If the **parent's priority is already higher or equal** → the item is in the right place → **stop**.
   - If the **current item's priority is higher** → it should be above its parent.
4. **Swap**: exchange the current item with its parent. Now the current item is one level higher.
5. **Move up**: update the position to the parent's position and go back to step 2.

**In simple terms**: keep swapping with the parent as long as "I'm more important than my parent", and stop when the parent is more important or we reach the top.

---

### 8. `_siftDown(i)` — Move an item DOWN to its correct position

This process takes an item at position `i` and moves it downward through the list until it finds its correct spot.

1. **Note the total number of items** in the list (call it `n`).
2. **Start a loop** that keeps running until the heap property is satisfied.
3. **Find the children**: for a position `i`, the left child is at `2 * i + 1` and the right child is at `2 * i + 2`.
4. **Assume the current item is the largest** (has the highest priority among itself and its children).
5. **Compare with the left child**: if the left child exists (its position is less than `n`) AND the left child's priority is higher than the current largest → the left child becomes the new largest.
6. **Compare with the right child**: if the right child exists AND the right child's priority is higher than the current largest → the right child becomes the new largest.
7. **Check the result**:
   - If the **largest is NOT the current position** → a child is more important → **swap** the current item with that child, update the position to the child's position, and go back to step 3.
   - If the **largest IS the current position** → the current item is already more important than both children → **stop**.

**In simple terms**: keep swapping with the bigger child as long as "a child is more important than me", and stop when both children are less important or there are no children left.
