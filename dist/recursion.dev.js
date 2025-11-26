"use strict";

function natural(start, end) {
  if (start > end) {
    return;
  }

  console.log(start);
  start++;
  natural(start, end);
}

natural(1, 5); // function even(num, limit) {
//     if (num > limit) 
//         return;       
//     if (num % 2 === 0) console.log(num);
//     even(num + 1, limit);          
// }
// even(1, 20);
// function fact(num){
//     if(num<=1){
//         return 1;
//     }
//     return num*fact(num-1);
// }
// console.log(fact(5))