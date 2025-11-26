let str="hello"
let arr=str.split("")
let start=0;
let end=arr.length-1;
while(start<end){
    let temp=arr[start];
    arr[start]=arr[end];
    arr[end]=temp;
    start++;
    end--;
}
console.log(arr.join(""))

// time complexity is O(n/2) => O(n)
// space complexity is O(1)