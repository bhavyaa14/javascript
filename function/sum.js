function sumDigits(num1){

    sum = 0

    while(num1 > 0){

        lastDigit = num1 % 10

        sum += lastDigit

        num1 = Math.floor(num1/10)
    }

    return sum
}

console.log(sumDigits(123))