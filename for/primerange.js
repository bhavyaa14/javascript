// chk and orint all prime num in a given range

let start = 7

let stop = 50

for(let num =start; num <= stop; num++){

    if(num >1){

        isprime = true

        for(let i = 2; i< num; i++){

            if (num % i == 0){

                isprime = false

                break

            }
        }
        if(isprime == true){

            console.log(num)
        }
    }

}

