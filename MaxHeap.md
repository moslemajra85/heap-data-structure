# Max Heap `delete()` Method

This note explains how the `delete()` method works in a Max Heap.

In a Max Heap:
- The biggest value is always at index `0` (the root).
- Every parent is greater than or equal to its children.

## `delete()` Function (Same Logic)

```js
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
```

## Easy Algorithm

1. If heap is empty, return `null`.
2. If heap has one value, remove and return it.
3. Save the root value (`maxValue`) because this is the value we want to delete.
4. Move the last value in the array to index `0`.
5. Start from index `0` and move down (this is called **sift down** or **heapify down**):
6. Find left child index: `2 * i + 1`.
7. Find right child index: `2 * i + 2`.
8. Compare current node with its children (only if child index is inside array bounds).
9. If one child is bigger, swap with the bigger child.
10. Continue until current node is already bigger than both children (or no children).
11. Return `maxValue`.

## Why `leftChildIndex < length` and `rightChildIndex < length`?

These checks make sure the child index exists in the array.

Example:
- If `length = 5`, valid indexes are `0, 1, 2, 3, 4`.
- If `leftChildIndex = 5`, that child does not exist.

So we must check bounds first, then compare values.
