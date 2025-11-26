class Stack {
    constructor() {
        this.items = [];
    }

    push(element) {
        this.items.push(element);
    }

    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }

    isEmpty() {
        return this.items.length === 0;
    }
}

function reverseArrayUsingStack(arr) {
    // Create a new stack
    const stack = new Stack();
    
    // Push all elements to stack
    for (let i = 0; i < arr.length; i++) {
        stack.push(arr[i]);
    }
    
    // Pop all elements and store back in array
    for (let i = 0; i < arr.length; i++) {
        arr[i] = stack.pop();
    }
    
    return arr;
}

// Test the function
let array = [1, 2, 3, 4, 5];
console.log("Original array:", array);
reverseArrayUsingStack(array);
console.log("Reversed array:", array);