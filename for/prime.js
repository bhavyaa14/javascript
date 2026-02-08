let number = 7

if(number > 1){

isPrime = true

for(let i = 2; i < number; i++){

    if(number % 2 == 0){

        isPrime = false

        break
    }
}

// if(isPrime == true){

//     console.log("number is prime")
// }

// else{

//     console.log("number is not prime")
// }
console.log(isPrime == true?"prime number":"notprime")

}
else{

    console.log("enter a value greater than one")


}