//push adds element at last
let arr = [1,2,3,4]
arr.push(5)
console.log(arr);

//pop removes from last
arr.pop()
console.log(arr);

//unshift adds elements at first
arr.unshift(8)
console.log(arr);

//shift removes element from first
arr.shift()
console.log(arr);

// length of array
console.log(arr.length); 

//slice(starting and last index)
let part=arr.slice(0,2)
console.log(part);

arr.push(3)
console.log(arr);
//splice(starting index, how many to be remove , elements to be added)
arr.splice(1,2,5)
console.log(arr);
