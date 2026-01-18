let instance;
let counter = 0;

class Counter {
  constructor() {
    // Make sure that only one instance can be created
    if (instance) {
      throw new Error("You can only create one instance!");
    }
    instance = this;
  }

  getInstance() {
    return this;
  }

  getCount() {
    return counter;
  }

  increment() {
    return ++counter;
  }

  decrement() {
    return --counter;
  }
}

const singletonCounter = Object.freeze(new Counter());
/* 
freeze method will make sure that consuming code cannot modify the Singleton.
Properties on the frozen instance cannot be added or modified, which reduces 
the risk of accidentally overwriting the values on the Singleton.
*/
export default singletonCounter;
