import fs from "fs";

console.log("starting file processing");

const p = new Promise((res, rej) => {
  let data = {
    name: "brock",
    age: 90,
  };

  res(data);
});

fs.readFile("./readme.md", "utf8", (err, data) => {
  if (err) {
    throw err;
  } else {
    console.log("file reading is done");
    console.log(data);
  }
});

p.then((data) => console.log("promise data is ", data));

let i = 0;

while (i < 100) {
  i++;
}

setTimeout(() => {
  console.log("i am 0 second timeout");
}, 0);

setImmediate(() => console.log("i am immediate"));

setTimeout(() => {
  console.log("i am setTimeout");
}, 9000);

console.log("finished working");
// starting file processing
// finished working
// promise data is  { name: 'brock', age: 90 } => first tick as it's resolved so cb will run (MicroTask queue)
// i am 0 second timeout =>  timer queue in macroTask
// file reading is done => TIll then file io was done so run
// hey folk's whatsapp
// are you fine ?
//
// i am immediate => Check queue as setImmediate()
// i am setTimeout => whenever 9 second finishes

//
// starting file processing
// finished working
// promise data is  { name: 'brock', age: 90 } => in second Tick cycle as it's alredy in microTask queue
// i am immediate  => immediate is in Check queue but event loop hasn't Polled os if file is read or not so after in second Tick
// now it will register file callback to io queue that's why Check queue or setImmediate runs first
// file reading is done  => in Third tick it is run altho in background timer is still running io callback's don't get registered automatically
// like other callbacks it goes after polling
// hey folk's whatsapp   >> here it will be running in 4th tick cycle
// are you fine ?
//
// i am setTimeout // whenever 9 second is completed it will be running
