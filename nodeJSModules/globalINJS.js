import { add } from "./add.js";
// It is same as document or window object in broswer but node gives dirname returns current directory
// console.log(__dirname);

// Require is also an global function available to use it takes a path of FILE we wanna import
// console.log(require);

// Process global which gives info about current running process
// console.log(process);
// console.log(
//   process.nextTick(() => console.log("hello from inside of nextTick")),
// );

console.log(add(3, 2));
