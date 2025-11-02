function pushArr(arr, val) {
    // write your code here
   arr.push(val);
   return arr;
}

console.log(pushArr([1, 2, 3, 4, 5], "six")); // [1, 2, 3, 4, 5, "six"]
console.log(pushArr([4, 2, 12, 3, 7], [3, 2])) // [4, 2, 12, 3, 7, [3, 2]]