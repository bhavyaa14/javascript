// find the smallest number in the given array

numbers = [3,1,4,9,13,5,2]

smallest = numbers[0]

for (let i = 0; i < numbers.length; i++){

    if(numbers[i] < smallest){

        smallest = numbers[i]
    }
}

console.log(smallest)