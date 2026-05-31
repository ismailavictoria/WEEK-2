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

const numbers = [];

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

console.log(numbers);


  