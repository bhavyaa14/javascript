// create a fn to return the total number of digits in a number

function totalNum(num){

    total_count = 0

    while(num > 0){

        lastDigit = num % 10

        total_count = total_count + 1

        num = Math.floor(num/10)
    }

    return total_count
}

console.log(totalNum(123))
