// Let's create an object with method

const person = {
    "Name" : "Shubham",
    "Age" : '29',
    sayhello: function() {
        console.log(`Hello ${this.Name}`)
    }
}
console.log(person.sayhello());

// Creating new Object in JavaScript using Object Constructor

const newObject = Object();
console.log(newObject);
const objectRe = new Object();
console.log(objectRe);

// Create a Object Wrapperr for NUmber
const number = 23;
const numberObject = Object(number);
console.log(typeof numberObject);