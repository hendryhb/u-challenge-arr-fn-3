function reverseArr(arr) {
    // write your code here
    let newArr = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        
        newArr.push(arr[i])
    }
    return newArr;
}

console.log(reverseArr([1, 2, 3, 4, 5])); // [5, 4, 3, 2, 1]
console.log(reverseArr(['h', 'e', 'l', 'l', 'o'])) // ['o', 'l', 'l', 'e', 'h']