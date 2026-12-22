function linerSearch(arr, findvalue) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == findvalue) {
      return i;
    }
  }
  return -1;
}

const abcd = linerSearch([1, 2, 3, 4, 6], 1);
console.log(abcd);
const axsa = linerSearch([1, 2, 3, 4, 6], 4);
console.log(axsa);
const test = linerSearch([1, 2, 3, 4, 6], 23);
console.log(test);
