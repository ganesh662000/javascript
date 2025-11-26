"use strict";

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var Stack =
/*#__PURE__*/
function () {
  function Stack() {
    _classCallCheck(this, Stack);

    this.stack = [];
  }

  _createClass(Stack, [{
    key: "push",
    value: function push(data) {
      this.stack.push(data);
    }
  }, {
    key: "isEmpty",
    value: function isEmpty() {
      if (this.stack.length == 0) {
        return true;
      } else {
        return false;
      }
    }
  }, {
    key: "pop",
    value: function pop() {
      if (this.isEmpty()) {
        console.log('Stack is underflow');
        return;
      }

      return this.stack.pop();
    }
  }, {
    key: "peek",
    value: function peek() {
      if (this.isEmpty()) {
        console.log('Stack is Empty');
        return;
      }

      return this.stack[this.stack.length - 1];
    }
  }, {
    key: "size",
    value: function size() {
      return this.stack.length;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.stack = [];
    }
  }]);

  return Stack;
}();

var stack = new Stack();
stack.push(5);
stack.push(3);
stack.push(2);
stack.push(1);
console.log(stack);
console.log(stack.pop());
console.log(stack);
console.log(stack.peek());
console.log(stack.size());
stack.clear();
console.log(stack.isEmpty());