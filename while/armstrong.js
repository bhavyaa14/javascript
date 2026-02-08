let num = 153

let temp = num 

len = String(num).length

let sum = 0

while(num > 0){

    lastdigit = num % 10

    sum += lastdigit ** len

    num = Math.floor(num/10)
}

console.log(sum == temp ? "armstrong":"notarmstrong")