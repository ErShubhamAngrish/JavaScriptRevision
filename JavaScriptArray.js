const arr = [5,4,3,2,1];

  let tottal = 0;
  let maximumNumber = arr[0];
  let secondlargestNumber ;
  let count = 0;


for (let i = 1; i < arr.length; i++) {
  tottal = arr[i] + tottal;
  if(arr[i] > maximumNumber){
    secondlargestNumber = maximumNumber;
    maximumNumber = arr[i];
  }else if (arr[i] > secondlargestNumber && arr[i] !== maximumNumber){
    secondlargestNumber = arr[i];
  }
//   if(arr[i] %2 == 0){
//     count++;
//   }
}

// console.log(tottal);
console.log(maximumNumber);
console.log(secondlargestNumber);
// console.log(count);
