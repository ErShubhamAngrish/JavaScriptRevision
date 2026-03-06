// Create a Object in Javascript

const dummyObject = {
    "Name" :"Shubham",
    "age" : "30",
    "Height" : 5.7
}

// Access by dot notation
console.log(dummyObject.Name);
// Access by Bracket notation
console.log(dummyObject["Height"]);
// How to remove property from object We can delete
delete dummyObject.Height;
console.log(dummyObject);
// Check if property name available
console.log(dummyObject.hasOwnProperty('Height'));
// Another way is using in
console.log( "age" in dummyObject);

// Nested Objects

const person = {
    "name" :"Shubham",
    "age" : "29",
    "Height" : 5.7,
    "Weight" : '68Kg',
     skills : {
        "majorSkill" : "Android",
        "MinorSkill" : "React-Native"
     } 
}

console.log(person.skills.MinorSkill);