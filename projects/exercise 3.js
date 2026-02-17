class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        if (element === undefined || element === null) {
            return console.log("Please enter a valid element");
        } else {
            this.items.push(element);

        }

    }
    dequeue() {
        if (this.items.length === 0) {
            return console.log('empty queue');
        } else {
            const firstElement = this.items[0];
            this.items.shift();
            console.log('the first element is ' + firstElement);
            return firstElement;
        }
    }

    peek() {
        if (this.items.length === 0) {
            return console.log('empty queue');
        } else {
            console.log('the first element is ' + this.items[0]);
            return this.items[0];
        }
    }

    is_empty() {
        if (this.items.length === 0) {
            console.log(true);
            return true;
        }
        console.log(false);
        return false;
    }

    size() {
        console.log(this.items.length)
        return this.items.length;
    }

    print() {
        console.log(this.items.join(', '));

    }

}

const queue = new Queue();

queue.enqueue("apple");
queue.enqueue("banana");
queue.enqueue("orange");
queue.dequeue();
queue.peek();
queue.is_empty();
queue.size();
queue.print();

