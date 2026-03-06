// Arrays are data storage in your programs
const firstArray = ["Sanjeev", "Meenakshi", "Shubham", "Shivangi"];
console.log(firstArray[0]);
// Update elements in array by using it's index
firstArray[1] = "Lovely";
console.log(firstArray);
// If we assing values to index much larger than array lenght then in between items wil be indefine
console.log(firstArray);
console.log(firstArray[21]);
// Push Alements
firstArray.push("VIcky");
console.log(firstArray);
// Pop Elemets
firstArray.pop("VIcky");
console.log(firstArray);
// Shift Elemet
console.log(firstArray);
// Adding elements from starting of array
firstArray.unshift("Sanjeev");
console.log(firstArray);
// Remove element from starting of array
firstArray.shift();
console.log(firstArray);

// 2D Array
const twoDimensionalArray = [
  ["0", "1", "2"],
  ["Shubh", "Shubham", "Shivangi"],
  ["24", "29", "30"],
];
console.log(twoDimensionalArray[1][0]);

//Arrat Destructring (Actually it make new array)
const [father,mother,me,sister] = firstArray;
console.log(father);

// Can skip values if we are no interested like
const [fathernew,,sisternew] = firstArray;
console.log(fathernew);

// ...rest syntax is used to capture the remianing elements that are not destructure
const fruits = ['Apple','Orange','Banana',"Mango"];
const [firstFruit,secondFruit,...restfruit] = fruits;
console.log(firstFruit);
console.log(restfruit);

// Reverse String using array
const newString = 'Shubham';
const newArray = newString.split('');
console.log(newArray);
// Reverse array using reverse method 
const reversedArray = newArray.reverse();
console.log(reversedArray);
// Use Join to convert back to string
const reveresedString = reversedArray.join('');
console.log(reveresedString);
// Splice method of array to add remove elemets at middle
const vegetable = ["Corniflower",'Carrot','Tomato','Peass'];
const newVegetable = vegetable.splice(1,1,"Tinde",'Bengab');
console.log(vegetable);
console.log(newVegetable);
// included method to check if element exist in array
console.log(newVegetable.includes("Carrot",2));
// Shallow Copies of Arrays 
const arrayNew = ["Shubh","Kumar","Singh"];
//Using Slice 
const newcopy = arrayNew.slice();
newcopy.push("Shubhi")
console.log(arrayNew);
console.log(newcopy);
// Using concat
const checkArray = ["Abc",'edg','gh'];
const newcHECKaRRAY = [].concat(checkArray);
console.log(newcHECKaRRAY);
// Using Spread Operator
const spreadExample = ["You","You","Honey"];
const newSpreadExample = [...spreadExample];
console.log(newSpreadExample);



