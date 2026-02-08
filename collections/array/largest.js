// find the largest number in the given array

numbers = [3,1,4,9,13,5,2]

largest = numbers[0]

for (let i = 0; i < numbers.length; i++){

    if(numbers[i] > largest){

        largest = numbers[i]
    }
}

console.log(largest)