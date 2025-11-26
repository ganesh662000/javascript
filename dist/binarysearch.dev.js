"use strict";

function binarySearch(arr, targt) {
  var start = 0;
  var end = arr.length - 1;

  while (start <= end) {
    var mid = Math.floor(start + (end - start) / 2);

    if (arr[mid] == target) {
      return "".concat(target, " found at ").concat(mid, " index");
    } else if (arr[mid] < target) {
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return "element not found";
}

var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
var target = 8;
console.log(binarySearch(arr, target));