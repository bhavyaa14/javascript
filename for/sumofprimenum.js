// find the sum of prime numbers in a given range

let start = 4

let stop = 30

let sum = 0

for(let num =start; num <= stop; num++){

    if(num >1){

        isprime = true

        for(let i = 2; i < num; i++){

            if (num % i == 0){

                isprime = false

                break

            }
        }

        if(isprime == true){

            sum+=num
        }
    }
}

console.log(sum)