
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}


class SinglyLinkedList {
    constructor() {
        this.head = null;
    }

    insertAtStart(data) {
        const newNode = new Node(data);
        newNode.next = this.head;  
        this.head = newNode;     
        console.log(`${data} inserted at start`);
    }
    insertAtEnd(data) {
        const newNode = new Node(data);

        if (!this.head) {         
            this.head = newNode;
            console.log(`${data} inserted at end (list was empty)`);
            return;
        }

        let current = this.head;
        while (current.next) {     
            current = current.next;
        }
        current.next = newNode;    
        console.log(`${data} inserted at end`);
    }

  
   
    insertAtPosition(data, position) {
        if (position <= 1) {
            this.insertAtStart(data);
            return;
        }

        const newNode = new Node(data);
        let current = this.head;
        let count = 1;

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
        console.log(`${data} inserted at position ${position}`);
    }


    delete(value) {
        if (!this.head) {
            console.log("List is empty");
            return;
        }
        if (this.head.data === value) {
            this.head = this.head.next
            console.log(`${value} deleted`);
            return;
        }

        let current = this.head;
        while (current.next && current.next.data !== value) {
            current = current.next;
        }

        if (!current.next) {
            console.log(`${value} not found`);
            return;
        }

        current.next = current.next.next;
        console.log(`${value} deleted`);
    }
    traverse() {
        if (!this.head) {
            console.log("List is empty");
            return;
        }

        let current = this.head;
        let result = "";
        while (current) {
            result += current.data + " -> ";
            current = current.next;
        }
        result += "null";
        console.log(result);
    }
}
