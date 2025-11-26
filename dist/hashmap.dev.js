"use strict";

// let map=new Map()
// map.set("coldDrinks",10)
// map.set("Chops",5)
// map.set("Chocalate",10)
// console.log(map)
// you are given a para , find the most repeated word
// ex: "hey team we are hard working matlab when bhavesh comes matlab he is very dedicated matlab. when i see him matlab very dedicated "
// output : matlab
var str = "hey team we are hard working matlab when bhavesh comes matlab he is very dedicated matlab . when i see him matlab very dedicated";
var arr = str.split(" ");
var freq = new Map();

for (var i = 0; i < arr.length; i++) {
  if (freq.has(arr[i])) {
    freq.set(arr[i], freq.get(arr[i]) + 1);
  } else {
    freq.set(arr[i], 1);
  }
}

var word = "";
var frequency = 0;
var _iteratorNormalCompletion = true;
var _didIteratorError = false;
var _iteratorError = undefined;

try {
  for (var _iterator = freq[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
    var keyValye = _step.value;
    var key = keyValye[0];

    if (freq.get(key) > frequency) {
      word = key;
      frequency = freq.get(key);
    }
  }
} catch (err) {
  _didIteratorError = true;
  _iteratorError = err;
} finally {
  try {
    if (!_iteratorNormalCompletion && _iterator["return"] != null) {
      _iterator["return"]();
    }
  } finally {
    if (_didIteratorError) {
      throw _iteratorError;
    }
  }
}

console.log(word);