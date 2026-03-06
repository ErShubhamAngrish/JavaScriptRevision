// For...of Loops
// This loops is used when you want to iterate on iterable
const number = [1,2,3,4,5];
 for (let num of number ){
   // console.log(num);
 }
 const fruitsName = ['Apple','Banan','Orange'];
 for (let fruits of fruitsName){
   // console.log(fruits);
 }

 for (let fruits in fruitsName){
   console.log(fruitsName[fruits]);
 }

 const juices = {
   'name' : 'MangoJuice',
   'Benefits' : 'hEALTY',
    canDailyConsumed : true,
    'FruitCategorty' : ["First","Second","Third"]
 }
// For---in Loop used to loop over properties of object and also can loop over enumrable properties like Array,Maps
 for (let juice in juices){
   //console.log(`Juice ${juices[juice]}`);
 }

 // while loop
 let age = 18;
 while(age >18){
   console.log('You are eligble for voting');
 }
 // do-while loop
 do {
  console.log('You are eligble for dating');
 }while(age>18)

   // break and continue keywords are used to break the loop flow and continue used to skip the current iteration and floow from next
   for (let a=0;a<10;a++){
      if(a == 6){
         break;
      }
      console.log(a);
   }

   for (let b=0;b<10;b++){
      if(b == 5){
         continue;
      }
      console.log(b);
   }