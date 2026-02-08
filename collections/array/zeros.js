// move all zeros from the array to the end

numbers = [1,0,2,0,6,5,3]  // o/p >> [1,2,6,5,3,0,0]

let result =[]

for (let i = 0; i < numbers.length;i++){

    if(numbers[i] != 0){

        result.push(numbers[i])
    }
}

while(result.length < numbers.length){

    result.push(0)

}

console.log(result)