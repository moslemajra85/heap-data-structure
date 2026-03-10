export class MaxHeap {
  constructor() {
    this.data = [];
  }

  // ---------------------------------------------------------------
  // Static method: takes a plain array and rearranges it in-place
  // so it satisfies the max-heap property.
  //
  // Usage:  MaxHeap.heapify([3, 9, 2, 1, 4, 5])
  //         → returns [9, 4, 5, 1, 3, 2]  (a valid max-heap)
  // ---------------------------------------------------------------

  parentIndex(i) {
    return Math.floor((i - 1) / 2);
  }

  insert(value) {
    // push the value to the end of the array data
    this.data.push(value);
    this.bubbleUp(this.data.length - 1);
  }

  bubbleUp(i) {
    // while we are not at root
    while (i > 0) {
      const pIndex = this.parentIndex(i);

      // if parent is already greater than the child just break

      if (this.data[pIndex] >= this.data[i]) {
        break;
      }

      // otherwise swap child with parent
      [this.data[pIndex], this.data[i]] = [this.data[i], this.data[pIndex]];

      // we move up to parent position
      i = pIndex;
    }
  }

  delete() {
    if (this.data.length === 0) {
      return null;
    }

    if (this.data.length === 1) {
      return this.data.pop();
    }

    const maxValue = this.data[0];
    this.data[0] = this.data.pop();

    let i = 0;
    const length = this.data.length;

    while (true) {
      const leftChildIndex = 2 * i + 1;
      const rightChildIndex = 2 * i + 2;
      let largestIndex = i;

      if (
        leftChildIndex < length &&
        this.data[leftChildIndex] > this.data[largestIndex]
      ) {
        largestIndex = leftChildIndex;
      }

      if (
        rightChildIndex < length &&
        this.data[rightChildIndex] > this.data[largestIndex]
      ) {
        largestIndex = rightChildIndex;
      }

      if (largestIndex === i) {
        break;
      }

      [this.data[i], this.data[largestIndex]] = [
        this.data[largestIndex],
        this.data[i],
      ];
      i = largestIndex;
    }

    return maxValue;
  }

  static heapify(arr) {
    const n = arr.length;

    // Setp1: find the last non leaf node
    // the lead nodes occupy the second half of the array (indices  n/2 ... n-1)

    // the last non leadf ndde is sitting right before them (index (n-1)/2)

    const lastNonLeafNode = Math.floor(n / 2 - 1);

    // step2 : loop from the last non lead node up to the root (index = 0)
    // for each node we need to push it down

    for (let i = lastNonLeafNode; i >= 0; i--) {
      // current is the index of the node we are pusing down
      let current = i;

      while (true) {
        const left = 2 * current + 1;
        const right = 2 * current + 2;

        // assume the the current node is the largest
        let largest = current;

        // compare with  the left child (if it exists)

        if (left < n && arr[left] > arr[largest]) {
          largest = left;
        }

        // compare with the right child (if it exists)
        if (right < n && arr[right] > arr[largest]) {
          largest = right;
        }

        // if a child is larger, swap and continue  pushing down
        if (largest !== current) {
          [arr[current], arr[largest]] = [arr[largest], arr[current]];

          current = largest;
        } else {
          break;
        }
      }
    }

    return arr;
  }
}
