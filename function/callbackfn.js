// callback fn >> A fuction(B) is passed as an argument for a main function(A) in which A will be executed later

function Greet(callback){

    callback()
}

function sayHello(){

    console.log("hello")
}

Greet(sayHello)

// callback fn using parameters

//  >> execution of one fn is depend on another  
//  >> result is not available immediately 
//  >> used for asynchronus fn

function mainfunction(callback,num1,num2){  //callback = addnums

    callback(num1,num2)  //addnum()
}

function addNum(num1,num2){

    sum = num1 + num2

    console.log(sum)
}

mainfunction(addNum,10,20)