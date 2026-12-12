// Iterators is an object that knows how to produce 1 value at a time
// kinda like vending machine
// req 1 => coke
// req 2 => cookies
// req 3 => chips
// req 4 => nothings left
// similarly an Iterator holds an internal state and provides the next value when requested
//
function createIterator() {
  let count = 1; // Maintaining internal state

  // returnin a object of next function which retunns also a object {value,done} is js iterator protocol
  return {
    next() {
      if (count <= 5) {
        // post increment so first variables value is returned and then it is incremented in background
        return { value: count++, done: false };
      }

      return { value: undefined, done: true };
    },
  };
}

const k = createIterator();

console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());

// there is iterable protocol which says an object is an iitreable if it implemetns [Symbol.iterator]()
