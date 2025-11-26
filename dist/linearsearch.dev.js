"use strict";

function linearSearch(arr, target) {
  for (var i = 0; i < arr.length; i++) {
    if (target == 5) {
      return "".concat(target, " found on index ").concat(i);
    }
  }

  return "element not found";
}

var arr = [9, 1, 3, 5, 2, 8, 7, 4, 6];
var target = 5;
console.log(linearSearch(arr, target));