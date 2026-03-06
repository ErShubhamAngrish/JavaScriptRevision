function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = function () {
  return "Hi" + this.name;
};

// Stimulating new behaviour
function myNew(constructor, ...args) {
  const obj = {};
  obj.__proto__ = constructor.prototype;
  const result = constructor.call(obj, ...args);
  return result !== null && typeof result === "object" ? result : obj;
}

// Stimulating new behaviour by using Object.create
function myNewUsingObjectCreate(constructor, ...args) {
  const obj = Object.create(constructor.prototype);
  const result = constructor.call(obj, ...args);
  return result !== null && typeof result === "object" ? result : obj;
}

function Car(Brand,speed){
    this.Brand = Brand;
    this.speed = speed;
}

Car.prototype.accelerate = function() {
   this.speed = this.speed + 10; 
   return 'Increased Speed to' + this.speed;
} 

const  swift = new Car("Maruti",20);
const  etios = new Car("Toyota",50);

console.log(swift.accelerate());
console.log(etios.accelerate());





const p = myNewUsingObjectCreate(Person, "Shubham");
///console.log(p.sayHi());
