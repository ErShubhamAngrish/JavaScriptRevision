// Normal Functions

function calculateSum () {

}
// Arrow Functions

const sum = (name) => {
    console.log("SUM calculated");
}

// Arrow Function can written without any bracket if it has only one parameter

const sumOneParam = name => {
  console.log("sUM WITH PARAM");
}

// iF your function has no parmms then use paranthese like this

const sumWihtoutParam = () => {
    console.log("Calculaye sum");
}

// If function body is of line then we can write it like in single line withoutfunction paran

const singleLineFunction = name => console.log("Written is"); 

// Function with return values in single value should be wriiten without return in body

const funcWithoutretunrKeyoword = (width,height) => width * height;