function gradeFunction() {
    // Each input stored in a separate variable
    let english = parseFloat(prompt("Enter marks for English:"))
    let malayalam = parseFloat(prompt("Enter marks for Malayalam"))
    let chemistry = parseFloat(prompt("Enter marks for Chemistry"))
    let physics = parseFloat(prompt("Enter marks for Physics"))
    let maths = parseFloat(prompt("Enter marks for Mathametics"))

    //total marks are calculated by adding the individual marks of each subject
    let total = english + malayalam + chemistry + physics + maths

    // average marks are computed by dividing the total marks by the number of subjects 
    let average = total / 5 // 5-sujects

    // grade based on the average marks.
    let grade;

    if (average >= 90) {
        grade = "A+"

    } else if (average >= 80 && average <= 89) {
        grade = "A"

    } else if (average >= 70 && average <= 79) {
        grade = "B"
    } else if (average >= 60 && average <= 69){
        grade = "C"
    } else if (average >= 50 && average <=59){
        grade = "D"
    } else if (average < 50){
        grade = "F"
    }else {
        alert("Enter a valid mark")
    }

    alert(`Total mark:${total} \n Average: ${average} \n Grade: ${grade}`)

}