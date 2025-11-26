"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

var Node = function Node(data) {
  _classCallCheck(this, Node);

  this.data = data;
  this.next = null;
};

var SinglyLinkedList =
/*#__PURE__*/
function () {
  function SinglyLinkedList() {
    _classCallCheck(this, SinglyLinkedList);

    this.head = null;
  }

  _createClass(SinglyLinkedList, [{
    key: "insertAtStart",
    value: function insertAtStart(data) {
      var newNode = new Node(data);
      newNode.next = this.head;
      this.head = newNode;
      console.log("".concat(data, " inserted at start"));
    }
  }, {
    key: "insertAtEnd",
    value: function insertAtEnd(data) {
      var newNode = new Node(data);

      if (!this.head) {
        this.head = newNode;
        console.log("".concat(data, " inserted at end (list was empty)"));
        return;
      }

      var current = this.head;

      while (current.next) {
        current = current.next;
      }

      current.next = newNode;
      console.log("".concat(data, " inserted at end"));
    }
  }, {
    key: "insertAtPosition",
    value: function insertAtPosition(data, position) {
      if (position <= 1) {
        this.insertAtStart(data);
        return;
      }

      var newNode = new Node(data);
      var current = this.head;
      var count = 1;

      while (current && count < position - 1) {
        current = current.next;
        count++;
      }

      if (!current) {
        console.log("Position out of range");
        return;
      }

      newNode.next = current.next;
      current.next = newNode;
      console.log("".concat(data, " inserted at position ").concat(position));
    }
  }, {
    key: "delete",
    value: function _delete(value) {
      if (!this.head) {
        console.log("List is empty");
        return;
      }

      if (this.head.data === value) {
        this.head = this.head.next;
        console.log("".concat(value, " deleted"));
        return;
      }

      var current = this.head;

      while (current.next && current.next.data !== value) {
        current = current.next;
      }

      if (!current.next) {
        console.log("".concat(value, " not found"));
        return;
      }

      current.next = current.next.next;
      console.log("".concat(value, " deleted"));
    }
  }, {
    key: "traverse",
    value: function traverse() {
      if (!this.head) {
        console.log("List is empty");
        return;
      }

      var current = this.head;
      var result = "";

      while (current) {
        result += current.data + " -> ";
        current = current.next;
      }

      result += "null";
      console.log(result);
    }
  }]);

  return SinglyLinkedList;
}();