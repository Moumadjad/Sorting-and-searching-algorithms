function insertionSort(arr) {

    for (let i = 1; i < arr.length; i++) {

        let key = arr[i];
        let j = i - 1;

        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }

        arr[j + 1] = key;
    }

    return arr;
}

// Example usage
let numbers = [8, 3, 5, 2, 9, 1];

console.log("Original array:", numbers);
console.log("Sorted array:", insertionSort(numbers));