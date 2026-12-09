const p = new Promise((res, rej) => {
  console.log("i am just inside promise");

  setTimeout(() => {
    console.log("i'm inside promise setTimeout");
    res(40);
  }, 7000);

  console.log("promise is done bro");
});

setTimeout(() => {
  console.log("i am outside of promise the setTimeout");
}, 0);

p.then(function onFullFillment(value) {
  console.log(value);
});

process.nextTick(() => {
  console.log("im process new tick");
}); // gonna get registered to NextTick queue
console.log("sync code is all done bro");
