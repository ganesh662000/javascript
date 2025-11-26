const prompt= require('prompt-sync')();
// only lowercase alphabates without space
let str= prompt("Enter your string: ");
let arr=[]
for(let i=0;i<26;i++){
    arr[i] = 0;
}
console.log(str)
for(let i=0;i<str.length;i++){
    let idx=str.charCodeAt(i)-97;
    arr[idx]++
}
console.log(arr)