
let name = prompt("enter your name: ");
let grade = prompt("enter your grade: ");

function calculateGrade(grade){
if (grade >= 90){
       return console.log("your grade is A "+ name );
        } else if (grade >= 80 && grade >= 89){
            return console.log("your grade is B "+ name );
        } else if (grade >= 70 && grade >= 79){
            return console.log("your grade is C "+ name );
        } else if (grade >= 60 && grade >= 69){
            return console.log("your grade is D "+ name );
        } else {
            return console.log("your grade is F "+ name );
        }
};
