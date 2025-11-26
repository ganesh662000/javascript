"use strict";

function fibbo(a, b, range) {
  if (range <= 0) {
    return;
  }

  console.log(a);
  var c = a + b;
  a = b;
  b = c;
  range--;
  fibbo(a, b, range);
}

fibbo(0, 1, 10);