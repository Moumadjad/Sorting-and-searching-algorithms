// go through the array and insert each number where it belongs
// This sorts arr in place so the original array gets changed too
function insertionSort(arr) {

    for (let i = 1; i < arr.length; i++) {

        // this is the number we're placing
        // everything from index 0 to i-1 is already sorted, we just need to find its spot in there
        let key = arr[i];
        let j = i - 1;

        // push bigger numbers one step to the right to make room
        // trace for i=1 on [8,3,5,2,9,1]: key=3, j=0, arr[0]=8>3 so arr becomes [8,8,5,2,9,1] and j becomes -1, loop stops
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }

        // now put key in the free spot
        arr[j + 1] = key;
    }

    return arr;
}

// Example usage
let numbers = [8, 3, 5, 2, 9, 1];

console.log("Original array:", numbers);
console.log("Sorted array:", insertionSort(numbers));