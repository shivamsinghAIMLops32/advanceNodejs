// execution is as follows
// hello
// im main
// 80
const p = new Promise((res, rej) => {
  console.log("hello");

  res(80);
});

console.log("im main");

p.then(function onfull(val) {
  console.log(val);
});
