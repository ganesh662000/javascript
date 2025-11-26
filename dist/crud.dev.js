"use strict";

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

// CRUD : Create , Read , Update , Delete
var Node = function Node(val) {
  _classCallCheck(this, Node);

  this.left = null;
  this.val = val;
  this.right = null;
};

var BinaryTree =
/*#__PURE__*/
function () {
  function BinaryTree() {
    _classCallCheck(this, BinaryTree);

    this.root = null;
  }

  _createClass(BinaryTree, [{
    key: "insert",
    value: function insert(val) {
      var node = new Node(val);

      if (this.root == null) {
        this.root = node;
        return;
      }

      var queue = [];
      queue.push(this.root);

      while (queue.length > 0) {
        var currentNode = queue.shift();

        if (currentNode.left == null) {
          currentNode.left = node;
          return;
        } else {
          queue.push(currentNode.left);
        }

        if (currentNode.right == null) {
          currentNode.right = node;
          return;
        } else {
          queue.push(currentNode.right);
        }
      }
    }
  }, {
    key: "inorder",
    value: function inorder(parent) {
      if (parent == null) {
        return;
      }

      this.inorder(parent.left);
      console.log(parent.val);
      this.inorder(parent.right);
    }
  }, {
    key: "update",
    value: function update(oldValue, newValue) {
      if (this.root == null) {
        return false;
      }

      var queue = [];
      queue.push(this.root);

      while (queue.length > 0) {
        var currentNode = queue.shift();

        if (currentNode.val == oldValue) {
          currentNode.val = newValue;
          return true;
        }

        if (currentNode.left != null) {
          queue.push(currentNode.left);
        }

        if (currentNode.right != null) {
          queue.push(currentNode.right);
        }
      }

      return false;
    }
  }, {
    key: "delete",
    value: function _delete(val) {
      if (this.root == null) {
        console.log("tree is empty");
        return false;
      }

      if (this.root.left == null && this.root.right == null) {
        if (this.root.val == val) {
          this.root = null;
          return true;
        }
      }

      console.log("root" + this.root.val);
      var queue = [];
      queue.push(this.root);
      var keyNode = null;
      var temp = null;

      while (queue.length > 0) {
        temp = queue.shift();

        if (temp.val == val) {
          keyNode = temp;
        }

        if (temp.left != null) {
          queue.push(temp.left);
        }

        if (temp.right != null) {
          queue.push(temp.right);
        }
      }

      if (keyNode != null) {
        var lastValue = temp.val;
        this.deleteDeepest(temp);
        keyNode.val = lastValue;
        return true;
      }

      return false;
    }
  }, {
    key: "deleteDeepest",
    value: function deleteDeepest(temp) {
      var queue = [];
      queue.push(this.root);

      if (this.root == temp) {
        this.root = null;
        return;
      }

      while (queue.length > 0) {
        var currentNode = queue.shift();

        if (currentNode.left == temp) {
          currentNode.left = null;
          return;
        } else if (currentNode.left != null) {
          queue.push(currentNode.left);
        }

        if (currentNode.right == temp) {
          currentNode.right = null;
          return;
        } else if (currentNode.right != null) {
          queue.push(currentNode.right);
        }
      }
    }
  }]);

  return BinaryTree;
}();

var tree = new BinaryTree();
tree.insert(1);
tree.insert(2);
tree.insert(3);
tree.insert(4);
tree.insert(5);
tree.inorder(tree.root);
tree.update(1, 6);
tree["delete"](2);
tree["delete"](1);
tree["delete"](3);
tree["delete"](5);
tree["delete"](1);
tree.inorder(tree.root);