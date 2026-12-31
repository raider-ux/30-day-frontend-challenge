let a = 1;
let b = 2;
b += a;
//console.log("b is "+b);

if (a<b) {
    //alert("a is less than b");
} else if (a>b) {
   // console.log("a is greater than b");
}

// let name = prompt("What is your name", "name");
// console.log(name);


//vote checker app
// let age = prompt("What is your age", 0);
// while (age !== null){
//     let numAge = Number(age);

//     if (!isNaN(age) && numAge > 0 && age.trim() !== "") {
//         if (age <18 ) {
//             alert("You cannot vote");
//         } else {
//             alert("You can vote");
//         }
//         break;
//     }
//     age = prompt("Invalid Input! what is your age")

// }

//grade program
let grade = prompt("what is your score", 72);

while(grade !== null) {
    let numGrade = Number(grade)
    if (!Number.isNaN(numGrade) && numGrade > -1 && numGrade <101 && grade.trim() !== "") { 
        if (numGrade > 69) {   
        alert("Congratulations, you scored an A")
        } else if (numGrade > 59 ) {
            alert("Congratulations, you scored a B")
        } else if (numGrade > 39 ) {
            alert("Congratulations, you scored a C")
        } else {
            alert("Keep practicing");
        }
        break;
    }
    
    grade = prompt("Invalid Input! what is your Grade");
}