// define a fn to check the largest among the 3 numbers

function largest(a,b,c){

    if(a > b && a > c){

        console.log(a)
    }

    else if(b > a && b > c){

        console.log(b)
    }

    else{

        console.log(c)
    }

}

largest(4,5,6)