//buble sort for ascending order
function bubble(arr){
    let n=arr.length;
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-1-i;j++){
            if(arr[j]>arr[j+1]){
                let temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
    }
}
let arr=[5,3,8,4,2];
console.log(`before sorting: ${arr}`);
bubble(arr);
console.log(`after sorting: ${arr}`);

//buble sort for descending order
function bubble(arr){
    let n=arr.length;
    for(let i=0;i<n-1;i++){
        for(let j=0;j<n-1-i;j++){
            if(arr[j]<arr[j+1]){
                let temp=arr[j];
                arr[j]=arr[j+1];
                arr[j+1]=temp;
            }
        }
    }
}
let arr=[5,3,8,4,2];
console.log(`before sorting: ${arr}`);
bubble(arr);
console.log(`after sorting: ${arr}`);