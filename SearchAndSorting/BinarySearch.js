


function binarySearch(arr, target) {

    let left = 0;
    let right = arr.length - 1;
    

    while (left <= right) {
        let middle = Math.floor((left + right) / 2);
        if (arr[middle] === target) {
            return middle;
        } else if (arr[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }
    return -1;

}

const ans = binarySearch([-1, 0, 3, 5, 9, 12],9)
console.log(ans)
// Example 1:

// Input: nums = [-1,0,3,5,9,12], target = 9
// Output: 4
// Explanation: 9 exists in nums and its index is 4
// Example 2:

// Input: nums = [-1,0,3,5,9,12], target = 2
// Output: -1
// Explanation: 2 does not exist in nums so return -1