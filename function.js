
function intro(name,job,location){
    console.log("My name is" + name);
    console.log("I am working as" + job);
    console.log("in" + location);

}
intro( " Ganesh"," SDE"," pune")

//function declaration
function add (a,b){
    console.log(a+b);
    return a+b;
}


//function expression
let sum=function(a,b){
    console.log(a+b);
}
    
    //arrow function
    let addition=(a,b)=>console.log(a+b);

    add(5,7)
    sum(6,8)
    addition(9,4)