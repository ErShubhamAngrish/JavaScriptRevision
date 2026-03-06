const p = new Promise((resolve, reject) => {
  resolve("Success");
});


new Promise(() => {
  console.log("Inside");
});

console.log("Outside");


// then is always async
Promise.resolve(10).then(val => console.log(val));
console.log("Done");

// Chaining Promises
Promise.resolve(2).then(val => val +2).then(val => val + 4).then(val => console.log(val));


// Promise All
Promise.all([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
]).then(console.log);

Promise.all([
    new Promise(res => setTimeout(() => res(1),300)),
    new Promise(res => setTimeout(()=> res(2),100 )),
    new Promise(res => setTimeout(() => res(3),200))
]).then(console.log);

Promise.all([
    Promise.resolve(1),
    Promise.reject('eRROR'),
    Promise.resolve(3)
]).then(console.log).catch(console.log);