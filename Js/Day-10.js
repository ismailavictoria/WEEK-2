// Print an array of numbers between 0 and 100
// If the number is divisible by 3, print Fizz
// If a number is divisible by 5, print Buzz
// If a number is divisible by both 3 and 5, print FizzBuzz


/**const numbers = []

for (let i= 0; i <= 100; i++) {
  if (i % 3 ===0 && i % 5 ===0 ) {
    numbers.push("FizzBuzz")
  } else if(i % 5 === 0) {
    numbers.push("Buzz")
  }else if(i % 3 ===0 ) {
numbers.push("Fizz")
  }
  else {
    numbers.push(i)
  }
}
console.log(numbers)*/

/*const numbers = [];

for (let i = 0; i <= 100; i++) {
  let result = "";

  if (i % 3 === 0) {
    result += "Fizz";
  }

  if (i % 5 === 0) {
    result += "Buzz";
  }

  if (result === "") {
    numbers.push(i);
  } else {
    numbers.push(result);
  }
}

console.log(numbers);*/
const nums = [1, 2, 3]

const student = {
  name: "Jemila",
  hobby: 'eating',
  age: 10,
  isFemale: true,
  courses: ["Javascript", "Git", "HTML", "CSS"],
  action: function() {
    console.log(`${this.name} enjoys ${this.hobby}`)
  }

} 

//console.log(student.name)
//console.log(student["age"])

//student.action()

let number = 21.889373
//console.log(number)
//console.log(typeof number)
//console.log(number.toFixed(2))


//console.log(Math.ceil(number))
//console.log(Math.floor(number))
//console.log(Math.round(number))

//console.log(Math.random())

// Challange - write code that generates a random number between 0 and 10

//console.log(Math.floor(Math.random()*11))

// Challange - write code that generates a random number between 1 and 10
//console.log(Math.floor(Math.random()*10) + 1)

// A function that can return a random character from your name.  You enter your name, and it logs a random character in your name

/**
 * 1. Get name
 * 2. Validate the name entered
 * 3. Generate valid index based on name entered
 * 4. log to console
 */

 
function randName() {
  // 1. Get name
  let name = prompt("Enter your name")
  // 2. Validate the name entered
  let isValid = !!name
  if (isValid) {
    // 3. Generate valid index based on name entered
    let nameLength = name.length
    let randomIndex = Math.floor(Math.random() * nameLength)

    // 4. log to console
    console.log(name[randomIndex])
  } else {
   console.log("you did not enter a valid name")
  }
  
}
randName()







  