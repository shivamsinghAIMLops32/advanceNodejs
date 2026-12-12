// Generator is an type of iterator and it has itreables init
//
// so a Generator is an upgraded way of itearators cause we don't have to maintain any internal state or returning {next()}
//
function* generateNumbers() {
  for (let i = 0; i < 5; i++) {
    yield i;
  }
}

const p = generateNumbers();
console.log(p.next());
console.log(p.next());
console.log(p.next());
console.log(p.next());

function* getNumbers() {
  for (let i = 1; i <= 5; i++) {
    yield i;
  }
}

const k = getNumbers();
console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());
console.log(k.next());
