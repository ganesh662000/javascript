"use strict";

var prompt = require('prompt-sync')(); // only lowercase alphabates without space


var str = prompt("Enter your string: ");
var arr = [];

for (var i = 0; i < 26; i++) {
  arr[i] = 0;
}

console.log(str);

for (var _i = 0; _i < str.length; _i++) {
  var idx = str.charCodeAt(_i) - 97;
  arr[idx]++;
}

console.log(arr);