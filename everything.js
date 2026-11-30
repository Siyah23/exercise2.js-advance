// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0-> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively.
function sum(num) {
  if (typeof num !== "number" || num % 1 == 0) {
    return "The value passed is not a number"
  }
  let total = 0
  for (let i = 0; i <= num; i++) {
    total += i;
  }
  return total;
}
console.log(sum(5));
console.log(sum(10));
console.log(sum(15));

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4)-> 4*3*2*1 //output 24
function factorial(num) {
  let result = 1
  for (let i = num; i >= 1; i--) {
    result *= i; 
  }
  console.log(result);
}
factorial(4)

// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the function is called with 3 arguments it will add all 3 numbers together. If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately. Then divide them accordingly, eg funkyMath(8,2,3,5)-> 8+2 divided by 3+5-> 10/8 //output 1,25
function funkyMath(a, b, c, d) {
  if (arguments.length === 2) {
    return b - a;
  }
  else if (arguments.length === 3) {
    return a + b + c;
  }
  else if (arguments.length === 4) {
    return (a + b) / (c + d);
  }
}
console.log(funkyMath(3, 6));
console.log(funkyMath(3, 6, 9));
console.log(funkyMath(3, 6, 9, 12));

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
let numbers = [1, 2, 33, 45, 6, 44]
let oddNumbers = []
let evenNumbers = []
for (let num of numbers) {
  if (num % 2 !== 0){
    oddNumbers.push(num);
  } else{
    evenNumbers.push(num);
  }
}
oddNumbers.sort((a, b) => a - b);
numbers = evenNumbers;
console.log("Even numbers:", numbers);
console.log("Odd numbers:", oddNumbers);

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
let me = {
  firstName: "Siyamthanda",
  lastName: "Tomtala",
  age: 22,
  favouriteColour: "Blue",
  dreamCar: "BMW"
};
console.log(me);

// TODO: Create and add a new property and value of ‘favourite food’ to the object.
me.favouriteFood = "Pizza";
console.log(me);

// TODO: . Now delete the age property from the object.
delete me.age; 
console.log(me);
