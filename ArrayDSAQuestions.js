

function ComputeTwoSum(arr,target)  {
   for(let i = 0; i<arr.length;i++){
      for (let j =i+1; j< arr.length;j++){
        if(arr[i] + arr[j] == target){
            return [i,j];
        }
      }
   }
}

function OptimizedApproach(arr,target){
    const map = new Map();
    for(let i =0;i<arr.length;i++){
        const complement = target - arr[i];
        if(map.has(complement)){
            return [map.get(complement),arr[i]];
        }
        map.set(arr[i],i);
    }
}

const TwoSum = function() {

}
