function randomGenNumber(digit) {
  return Math.floor(Math.random() * digit);
}

function createPromiseWithTimeout() {
  return new Promise(function (res, rej) {
    setTimeout(() => {
      let num = randomGenNumber(20);

      if (num % 2 == 0) {
        res(num);
      } else {
        rej("shit it's odd number");
      }
    }, 3000);
    console.log("time out went to callback queue");
  });
}

const p = createPromiseWithTimeout();

console.log(p); // p is an promise object it has an state which currently is pending and if it is resolved then it is Fullfilled or else rejected state
console.log(p.value); // this is going to be undefined unless we call the promise so value of promise
// when defualt is undefined
// but when promise is either resolved or rejected that same value is filled init

p.then(
  function onfullfilhandler(value) {
    console.log(p);
    console.log(value);
  },
  function onrejectionhandled(value) {
    console.log(value);
  },
);
