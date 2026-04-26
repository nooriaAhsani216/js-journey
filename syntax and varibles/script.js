// alert("Hello dear");
const firstName = "Nooria";
let   gradeLevel = 11;
 console.log(firstName, gradeLevel);

/* Student Grade Calculation */
 let studentName = "Amina";
 let assignmentScore = 85;
 let examScore = 92;
 let finalGrad = (assignmentScore * 0.4) + (examScore * 0.6);
 console.log(`${studentName}'s final grade is ${finalGrad}`);
 examScore = 95;
 finalGrad = (assignmentScore * 0.4) + (examScore * 0.6);
 console.log(`${studentName}'s final grade is ${finalGrad}`);

 /* Click-counter */
 const loginButton = document.querySelector("#loginButton");
 const message = document.querySelector("#message");
 let loginCount = 1;
 loginButton.onclick = ()=>{
    loginButton.textContent = "Loggedin Again!";
    message.textContent = `${studentName} has logged in ${loginCount} times`;
    loginCount +=1;
 }

 