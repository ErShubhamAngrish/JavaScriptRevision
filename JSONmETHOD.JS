// JSON is used to send data between different applications
// Every key must use double quotted and string must use double quoted
// It cannot have any functions,methos

const newObject = {
    "Name" :"Shubha",
    "Age" :"27",
    "Height" : "45",
}

//Convert JSON OBject into JSON String
console.log(JSON.stringify(newObject));
const jsonStrin = JSON.stringify(newObject);

// Convert Back JSON String into JSON Object
console.log(JSON.parse(jsonStrin));