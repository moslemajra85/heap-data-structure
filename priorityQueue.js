// ================================================================
// PRIORITY QUEUE (Max-Priority) — built on top of a Max-Heap
// ================================================================
//
// A priority queue is like a waiting line where the person with
// the HIGHEST priority always gets served first, no matter when
// they arrived.
//
// Each item has two parts:
//   • value   — the actual data (a name, a task, etc.)
//   • priority — a number that decides how important it is
//
// We store items in an array that follows the max-heap rule:
//   → Every parent's priority >= its children's priorities
//   → So the item with the highest priority is always at index 0
//
// ================================================================

export class PriorityQueue {

  // ------------------------------------------
  // constructor: called when you do new PriorityQueue()
  // It creates an empty array to hold our items
  // ------------------------------------------
  constructor() {
    // this.heap is the array that stores all items
    // each item is an object like { value: "task", priority: 5 }
    this.heap = [];
  }

  // ------------------------------------------
  // size: returns how many items are in the queue
  // ------------------------------------------
  size() {
    return this.heap.length;
  }

  // ------------------------------------------
  // isEmpty: returns true if the queue has no items
  // ------------------------------------------
  isEmpty() {
    return this.heap.length === 0;
  }

  // ------------------------------------------
  // peek: look at the highest-priority item
  // WITHOUT removing it from the queue
  // ------------------------------------------
  peek() {
    // if the queue is empty, return null (nothing to show)
    if (this.isEmpty()) {
      return null;
    }
    // the highest-priority item is always at the top (index 0)
    return this.heap[0];
  }

  // ------------------------------------------
  // enqueue (add an item to the queue)
  //
  // Steps:
  //   1. Push the new item to the END of the array
  //   2. "Bubble it up" to its correct position
  //      so the heap property is maintained
  // ------------------------------------------
  enqueue(value, priority) {
    // create an object that holds both the value and its priority
    const item = { value, priority };

    // add the item to the end of the array
    this.heap.push(item);

    // now bubble it up — move it towards the top
    // if its priority is higher than its parent's
    this._bubbleUp(this.heap.length - 1);
  }

  // ------------------------------------------
  // dequeue (remove and return the highest-priority item)
  //
  // Steps:
  //   1. Save the top item (index 0) — that's the answer
  //   2. Move the LAST item to the top
  //   3. "Sift it down" to its correct position
  //   4. Return the saved top item
  // ------------------------------------------
  dequeue() {
    // if the queue is empty, return null
    if (this.isEmpty()) {
      return null;
    }

    // if there is only one item, just pop and return it
    if (this.heap.length === 1) {
      return this.heap.pop();
    }

    // save the top item (highest priority)
    const top = this.heap[0];

    // take the last item and put it at the top
    this.heap[0] = this.heap.pop();

    // the new top item is probably too small for index 0,
    // so sift it down to its correct position
    this._siftDown(0);

    // return the item we saved
    return top;
  }

  // ------------------------------------------
  // _bubbleUp (private helper)
  //
  // Moves the item at index i upward through the heap
  // until it finds a parent with a higher (or equal) priority
  //
  //   Parent index formula:  Math.floor((i - 1) / 2)
  // ------------------------------------------
  _bubbleUp(i) {
    // keep going while we haven't reached the root (index 0)
    while (i > 0) {
      // find the parent's index
      const parentIndex = Math.floor((i - 1) / 2);

      // if the parent's priority is already >= ours, stop
      if (this.heap[parentIndex].priority >= this.heap[i].priority) {
        break;
      }

      // otherwise, swap this item with its parent
      [this.heap[parentIndex], this.heap[i]] = [this.heap[i], this.heap[parentIndex]];

      // move up to the parent's position and check again
      i = parentIndex;
    }
  }

  // ------------------------------------------
  // _siftDown (private helper)
  //
  // Moves the item at index i downward through the heap
  // until it's bigger than both its children
  //
  //   Left child index:   2 * i + 1
  //   Right child index:  2 * i + 2
  // ------------------------------------------
  _siftDown(i) {
    // get total number of items
    const n = this.heap.length;

    // keep looping until heap property is satisfied
    while (true) {
      // calculate left and right child indices
      const left = 2 * i + 1;
      const right = 2 * i + 2;

      // assume the current item is the largest for now
      let largest = i;

      // if left child exists AND has a higher priority, it's the new largest
      if (left < n && this.heap[left].priority > this.heap[largest].priority) {
        largest = left;
      }

      // if right child exists AND has a higher priority, it's the new largest
      if (right < n && this.heap[right].priority > this.heap[largest].priority) {
        largest = right;
      }

      // if a child was larger, swap and continue down
      if (largest !== i) {
        [this.heap[i], this.heap[largest]] = [this.heap[largest], this.heap[i]];
        // move down to the child position we swapped with
        i = largest;
      } else {
        // no child is larger → heap property is fine → stop
        break;
      }
    }
  }
}

// ================================================================
// USAGE EXAMPLE
// ================================================================
//
//   const pq = new PriorityQueue();
//
//   pq.enqueue("Low priority task",  1);
//   pq.enqueue("High priority task", 10);
//   pq.enqueue("Medium task",        5);
//
//   pq.peek();      // → { value: "High priority task", priority: 10 }
//   pq.dequeue();   // → { value: "High priority task", priority: 10 }
//   pq.dequeue();   // → { value: "Medium task",        priority: 5  }
//   pq.dequeue();   // → { value: "Low priority task",  priority: 1  }
//
// ================================================================
