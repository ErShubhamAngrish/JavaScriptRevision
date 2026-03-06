 console.log("cde");
const s = "(](]]("
const openBackets = [];

   for( let  c of s){
    if(c == "(" || c == "[" || c == "{"){
        openBackets.push(c);
        console.log(openBackets);
    }
    
     else if( c == ")" || c == "}" || c == "]"){
          if(openBackets.length == 0) return false;
           let top = openBackets[openBackets.length -1];
           if ((c === ')' && top !== '(') ||
                (c === '}' && top !== '{') ||
                (c === ']' && top !== '[')) {
                return false;
            }

            openBackets.pop();
     }
        console.log(openBackets.length ===0);
     return openBackets.length === 0;


   }

