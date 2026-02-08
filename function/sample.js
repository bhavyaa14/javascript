// function

// import export
// reusable
// dynamic values

// syntax

//     function functionname(param1,param2){       #fn header
//            function body                        #fn body
// }
// functionname()                                  #caller


function greet(){

    console.log("hello everyone")

}

greet()


// function with parameters

// parameter is a variable which accepts a value when the function is called

function addNum(num1,num2){  //num1,num2 parameters

    sum = num1 + num2

    console.log(sum)
}

addNum(num1 = 10, num2 = 20) // actual values for parameters passed during function call

addNum(num1 = 5, num2 = 7)

// function with return value

// return statement  >> which returns a specific value (outside) where the function is called 


function addNum(n1,n2){

    sum = n1 + n2

    return sum   
}

let result = addNum(10,20)  // caller

console.log(result)
