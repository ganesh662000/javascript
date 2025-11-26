"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(data) {
  _classCallCheck(this, Node);

  this.data = data;
  this.next = null;
};

var LinkedList =
/*#__PURE__*/
function () {
  function LinkedList() {
    _classCallCheck(this, LinkedList);

    this.head = null;
  }

  _createClass(LinkedList, [{
    key: "append",
    value: function append(data) {
      var node = new Node(data);

      if (this.head == null) {
        this.head = node;
        return;
      }

      var temp = this.head;

      while (temp.next != null) {
        temp = temp.next;
      }

      temp.next = node;
    }
  }, {
    key: "addAtPosition",
    value: function addAtPosition(position, data) {
      var node = new Node(data);
      var count = 1;
      var temp = this.head;

      while (temp != null && count < position - 1) {
        temp = temp.next;
        count++;
      }

      if (temp == null) {
        console.log("Position does not exist");
        return;
      }

      node.next = temp.next;
      temp.next = node;
    }
  }, {
    key: "display",
    value: function display() {
      var temp = this.head;
      var res = "";

      while (temp != null) {
        res = res + temp.data + "->"; // console.log(temp.data+"->")

        temp = temp.next;
      }

      console.log(res + null);
    }
  }, {
    key: "delete",
    value: function _delete(data) {
      if (this.head.data == data) {
        this.head = this.head.next;
        return;
      }

      var temp = this.head;

      while (temp.next != null && temp.next.data != data) {
        temp = temp.next;
      }

      if (temp.next == null) {
        console.log("Data not found");
        return;
      }

      temp.next = temp.next.next;
    }
  }]);

  return LinkedList;
}();

var list = new LinkedList();
list.append(1);
list.append(2);
list.addAtPosition(2, 3);
list.append(4); // console.log(list)

list.display();
list["delete"](3);
list.display();