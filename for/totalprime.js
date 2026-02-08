// identify the total num of prime num in a given range

let start = 3

let stop = 50

let count = 0

for(let num = start; num<= stop;num ++){

    if(num > 1){

        isprime = true

        for(let i = 2; i< num; i++){

            if (num % i == 0){

                isprime = false

                break
            }
        }

        if(isprime == true){

           count+=1
        }
    }

}

console.log(count)