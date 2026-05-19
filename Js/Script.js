/**
 * CHALLENAGE - CREATE GRADE CHECKER FUNCTION
 * 
 * The function should request for a score, and then give the coresponding grade
 * 
 * Grades
 * A - 70 and above
 * B - 60 to 69
 * C - 50 to 59
 * D - 40 to 49
 * F - 0 to 39
 * 
 * STEPS
 * 1. Get score from user
 * 2.Check if score entered is valid
 * 3.Grade based on score
 * 
 */ 
function CHECKER() {
  // 1. Get score from user
  let score = prompt("please enter a score between 0 and 100")
  score = parseFloat(score)

  //  2.Check if score entered is valid
  let isValid;
  if(score>=0 && score <=100) {
    isValid = true
  } else {
    isValid = false
  }

  // 3.Grade based on score
  if (isValid) {
    if (score >= 70) {
     alert("congratulations, you got an A")
    } else if (score >= 60 && score < 70) 
    {
      alert("you got a B. Welldone")
    } else if (score >= 50 && score <60)
    {
      alert("you got a C")
    } else if (score >= 40 && score <50) 
    {
      alert("you escaded - D")
    } else {
      alert("you don fail o, try again next term")
    }
  } else {
    alert("you entered an inValid number")
  }
  
  
}


//CHECKER()



//function checkerWithSwitch() {
   /**  1. Get score from user
  let score = Number(prompt("Enter your score"));

    //  2.Check if score entered is valid
  let isValid;
  if(score>=0 && score <=100) {
    isValid = true
  } else {
    isValid = false
  }

 // 3.Grade based on score
 if (isValid) {
   switch (score) {
     case (score >= 70) ``:
         alert("congratulations, you got an A")
         break;
  
      case (score >= 60 && score < 70):
         alert("you got a B. Welldone")
         break;

      case (score >= 50 && score <60):
         alert("you got a C")
         break;
      case (score >= 40 && score <50):
          alert("you escaded - D")
          break;

      default:      
        alert("you don fail o, try again next term")

    }
  } else {
       alert("you entered an invalid number")
  }
   
}


checkerWithSwitch()*/


let score = Number(prompt("Enter your  score"));

switch (true) {
  case (score < 0 || score > 100):
    alert("Invalid score");
    break;

  case (score >= 70):
    alert("congratulations, you got an A");
    break;

  case (score >= 60):
    alert("you got a B. Welldone");
    break;

  case (score >= 50):
    alert("you got a C");
    break;

  case (score >= 40):
    alert("you escaded - D");
    break;

  case (score >= 30):
    alert("you don fail o, try again next term");
    break;

  default:
   alert("Fail");


}