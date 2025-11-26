"use strict";

function selection(arr) {
  var n = arr.length;

  for (var i = 0; i < n; i++) {
    var small = i;

    for (j = i + 1; j < n; j++) {
      if (arr[small] > arr[j]) {
        small = j;
      }
    }

    var temp = arr[small];
    arr[small] = arr[i];
    arr[i] = temp;
  }
}

var arr = [6, 5, 5, 4, 3, 2, 1];
console.log("arr before sorting: ".concat(arr));
selection(arr);
console.log("arr after sorting: ".concat(arr));