// return the count of a specific character from a string

//          012345678910
let text = "mississippi"

let count = 0

let target = "s"

for ( i = 0; i< text.length ; i ++){   //i = 0  1 text[0] =="s"  count +=1

    if (text[i] == target){

        count ++
    }

}

console.log(count)