// create a new array which contains only the unique elements from the above array

let numbers = [12,5,8,20,7,15,8,20]

let unique = []

for (i = 0; i < numbers.length;i++){

    if(!unique.includes( numbers[i])){

        unique.push(numbers[i])
    }
}

console.log(unique)