function linearSearch(arr,target){
for(let i=0;i<arr.length;i++){
    if(target==5){
        return`${target} found on index ${i}`
    }
}
return`element not found`
}
let arr=[9,1,3,5,2,8,7,4,6]
let target=5
console.log(linearSearch(arr,target))