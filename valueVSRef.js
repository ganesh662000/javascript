let fridge = {
    coldDrink:"cola",
    juice:"mango"
}
let refrigerator=fridge;
console.log(fridge);
console.log(refrigerator);
fridge.juice="orange"
console.log("after update the fridge");
console.log(fridge);
console.log(refrigerator);