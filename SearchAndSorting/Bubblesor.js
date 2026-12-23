function bubblesort(arr) {
    let n = arr.length;


    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true
            }
        }

        if (swapped == false) {
            console.log("break")
            break;
        }

    }
    return arr;

}


const a = bubblesort([1, 3, 5, 2, 8])
console.log(a)


const b = bubblesort([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
console.log(b)