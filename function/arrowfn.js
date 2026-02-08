// arrow fn  (denote : =>) >> shorter way to write the fn in js

// const >> is mainly used for fn name

const details = (name , age) => {

    console.log(name)

    console.log(age)
}


// add 2 numbers

const add = (a,b) => a+b

console.log(add(10,20))

// find the square of a given num

const square = (a) => a **2

console.log(square(4))

// check a num is even or odd

const evenodd = (a) => (a % 2 == 0)?"Even":"Odd"

console.log(evenodd(6))

// check largest among two numbers

const largest = (a,b) => (a > b)?"a is largest":"b is largest"

console.log(largest(7,9))