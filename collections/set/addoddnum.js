// add odd numbers to a new set

numbers = [5,1,3,2,6,4,8,8,12]

odd = new Set()

for(i = 0; i < numbers.length; i++){

        if(numbers[i] % 2 != 0){

            odd.add(numbers[i])
        }
}

console.log(odd)


