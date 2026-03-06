// Curry Functions in JavaScript is used when all variables are not avilable at same time
// to pass to arguments then we javascript provide us way where each function call
// recursively calls to another function which calls to another functions

function  sum (a){
   return function(b) {
      return function(c){
        console.log(a+b+c);
      }
   }
}

 console.log(sum(1)(2)(3));
 console.log(sum.length);