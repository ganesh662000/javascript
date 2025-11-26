"use strict";

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var Stack =
/*#__PURE__*/
function () {
  function Stack() {
    _classCallCheck(this, Stack);

    this.items = [];
  }

  _createClass(Stack, [{
    key: "push",
    value: function push(element) {
      this.items.push(element);
    }
  }, {
    key: "pop",
    value: function pop() {
      if (this.isEmpty()) return null;
      return this.items.pop();
    }
  }, {
    key: "isEmpty",
    value: function isEmpty() {
      return this.items.length === 0;
    }
  }]);

  return Stack;
}();

function reverseArrayUsingStack(arr) {
  // Create a new stack
  var stack = new Stack(); // Push all elements to stack

  for (var i = 0; i < arr.length; i++) {
    stack.push(arr[i]);
  } // Pop all elements and store back in array


  for (var _i = 0; _i < arr.length; _i++) {
    arr[_i] = stack.pop();
  }

  return arr;
} // Test the function


var array = [1, 2, 3, 4, 5];
console.log("Original array:", array);
reverseArrayUsingStack(array);
console.log("Reversed array:", array);