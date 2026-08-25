# Sorting and Searching Algorithms

A small JavaScript implementation of **insertion sort**.

## What it does

Insertion sort builds a sorted array one element at a time. Starting from the
second element, it takes each value (`key`) and shifts it backward through
the already-sorted portion of the array until it lands in its correct
position. This repeats until every element has been placed, leaving the
whole array sorted in ascending order.

- Time complexity: O(n²) in the worst and average case, O(n) on
  already-sorted input.
- Space complexity: O(1) (sorts in place).

## How to run

The script requires [Node.js](https://nodejs.org/).

```bash
node "Sorting and searching algorithms.js"
```

## Example

The script sorts a sample array and logs the result to the console:

```js
let numbers = [8, 3, 5, 2, 9, 1];

console.log("Original array:", numbers);
console.log("Sorted array:", insertionSort(numbers));
```

Output:

```
Original array: [ 8, 3, 5, 2, 9, 1 ]
Sorted array: [ 1, 2, 3, 5, 8, 9 ]
```
