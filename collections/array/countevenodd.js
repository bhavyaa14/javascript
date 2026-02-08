// calculate the count of even and odd numbers 

let numbers = [12,5,8,20,7,15,8,20]

let evennum = 0

let oddnum = 0

for (let i = 0; i < numbers.length; i++){

    if(numbers[i] % 2 == 0){

        evennum+=1
    }

    else{

        oddnum+=1
    }
}

console.log("even:",evennum,"odd:",oddnum)

