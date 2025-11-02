function filterArr(arr, index) {
    // write your code here
    let newArr = [];
    for (let i = 0; i < arr.length; i++) {
        let elementArr = arr[i];
        // console.log(elementArr);
        // console.log(arr[index]);
        if (elementArr !== arr[index]) {
            newArr.push(elementArr);
        }
    }
    return newArr;
}

console.log(filterArr([1, 2, 3, 4, 5, 6], 3)) // [1, 2, 3, 5, 6];
console.log(filterArr([4, 5, 2, 11, 34, 121 ,21], 4)) // [4, 5, 2, 11, 121, 21]
console.log(filterArr([3, 2, 1], 0)) // [2, 1]