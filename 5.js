function split(str, param) {
    // write your code here
    let result = [];
    let temp = '';

    if (param.length === 0) {
        return `str '${str}' has no param`;
    }

    for (let i = 0; i <= str.length; i++) {
        let perChar = str[i];
        // console.log(perChar, "<< perChar");
        if (perChar !== param && perChar !== undefined) {
            temp += perChar;
            // console.log(temp, "<< temp");
        } else {
            result.push(temp);
            temp = '';
        }
    }
    return result;
}

console.log(split('i love javascript', ' ')); // ['i', 'love', 'javascript']
console.log(split('javascript is so cool', ' ')); // ['javascr', 'pt ', 's so cool']

