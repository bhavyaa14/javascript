// define a fn to check a given number is prime or not

function prime(num){

    isPrime = true

    for(let i = 2; i < num; i++){

       if(num % i == 0){

         isPrime = false

         break
        }
    }

    return isPrime

}

result = prime(7)

console.log(result)

