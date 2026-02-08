// get the total mark of a subject
// if the mark is greater or equal to 90 -> A
// mark above 80 and less than 90 -> B
// mark above 70 and less than or equal to 80 -> C
// mark above 60 and less than or equal to 70 -> D
// else Failed

let mark = 78;   // total mark of a student

if (mark >= 90) {

    console.log("Grade A");

} 

else if (mark >= 80 && mark < 90) {

    console.log("Grade B");

} 

else if (mark >= 70 && mark < 80) {

    console.log("Grade C");

} 

else if (mark >= 60 && mark < 70) {

    console.log("Grade D");
} 

else {

    console.log("Failed");
    
}

// for loop

for (i = 0; i <= 5; i++){
    console.log(i)
}
// iterating over a fixed range of numbers

// print the numbers from 10 to 1

for(i = 10; i >= 1; i--){
    console.log(i)
}

// print even numbers between 1 and 20

for(i = 2;i < 20;i+=2){
        console.log(i)
}

