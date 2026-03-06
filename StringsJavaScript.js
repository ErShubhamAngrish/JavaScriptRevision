// JavaScript also has String Object like String Primitive

const abcd = "Abcd";
// We can use properties like length on primitive itself because javscript under the hood wrap strin
// primitive into object
console.log(abcd.length);
// String Object
const abcdObject = String(abcd);
console.log(abcdObject.length);
console.log(abcd.length === abcdObject.length);

// tostring method is used on numbers,boolean,arrays,object to convert to string representatio
const totalMARKS = 20;
console.log(totalMARKS.toString());

const abcde = {
    "name" : "Shubham",
    "age" : 30
}
// Here we will get [Object Object] default string representation of object
//  we have to use json.stringfy actuallt to convert 
console.log(abcde.toString())

// Number constructor is used for type conversion to number
const valid = Number("1234");
console.log(valid);




 