function Animal(type) {
    this.type = type;
}


const dog = new Animal("Dog");

Animal.prototype.speak = function () {
    return "I am a" + this.type;
}


console.log(dog.speak());
console.log(dog.hasOwnProperty("speak"));
console.log(dog.__proto__);
console.log(Animal.prototype)

function Person() {}

console.log(typeof Person);
console.log(typeof Person.prototype);
console.log(typeof Person.__proto__);
