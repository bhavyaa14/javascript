// write a prgm to calculate the bonus 
// salary above or equal to 50k -. 10%
// salary above or equal to 30k -. 7%
// otherwise -> 5%

// get the salary and calculate the bonus and print the total

var salary = 45000;

var bonus;

var total;

if (salary >= 50000) {

    bonus = salary * (10/100);
}

else if (salary >= 30000) {

    bonus = salary * (7/100);
}

else {

    bonus = salary * (5/100);

}

total = salary + bonus;

console.log("Salary:", salary);

console.log("Bonus:", bonus);

console.log("Total:", total);
