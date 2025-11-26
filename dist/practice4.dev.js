"use strict";

var prompt = require("prompt-sync")();

function findMin(arr) {
  var min = arr[0];

  for (var i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }

  return min;
}

var n = parseInt(prompt());
var arr = [];

for (var i = 0; i < n; i++) {
  arr.push(parseInt(prompt()));
}

console.log(findMin(arr));