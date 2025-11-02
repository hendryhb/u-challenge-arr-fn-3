function sumArr(arr) {
    // write your code here
    let isNumber = typeof arr[0] === 'number';
    let result;
    
    if (isNumber === false) {
        result = '';
    } else {
        result = 0;
    } 
    for (let i = 0; i < arr.length; i++) {
        let elementArr = arr[i];        
        // console.log(elementArr, "<< elementArr");
        result += elementArr;
    }
    return result;

}

console.log(sumArr([1, 2, 3, 4, 5])); // 15
console.log(sumArr(['h', 'e', 'l', 'l', 'o'])) // 'hello'
