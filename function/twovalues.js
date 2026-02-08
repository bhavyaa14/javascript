// define a function which accepts 2 values
// return true if 2 numbers are even
// return false if any of them is even

function even(n1,n2){

    if(n1 % 2 == 0 && n2 % 2 ==0){

        return true
    }

    else if(n1 % 2 == 0 && n2 % 2 !=0 | n1 % 2 != 0 && n2 % 2 == 0){

        return false

    }

    else{

        return false
    }
}

result = even(9,7)

console.log(result)