// COMBINING ARRAY AND LOOPS
// 1. PRRINT AN ARRAYS OF NUMBERS FROM 1 - 50

 //   numbers.push(i)
//}


let numbers = []

//for(let i = 1; i<= 50; i++){
 // numbers.push(i)
//}
//let counter = 1

//do {
  //  numbers.push(counter)
    //counter += 1
//} while (counter <= 50)

  //  console.log(numbers)

 let counter = 1
  while (counter <= 50) {
    numbers.unshift(counter)
        counter++
  }

  console.log(numbers)