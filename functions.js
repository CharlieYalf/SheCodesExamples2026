function sayHello() {
  console.log("hello world");
}

sayHello();

const sayGoodbye = function () {
  console.log("Goodbye");
};

sayGoodbye();

function sayOurName(name) {
  console.log(name);
}

let userName = "charlie";
sayOurName(userName);
sayOurName("Alfalfa");

function addNumbers(num1, num2) {
  console.log(num1 + num2);
}

addNumbers(7, 8);
addNumbers(10, 12);
addNumbers(10, "text");

function returnMultipliedNumbers(num1, num2) {
  return num1 * num2;
}

let multipliedNumber = returnMultipliedNumbers(10, 12);
console.log(multipliedNumber);

returnMultipliedNumbers(multipliedNumber, 10);

function doILikeCoding(answer) {
  if (answer == true) {
    console.log("Charlie likes coding");
  } else if (answer == false) {
    console.log("Charlie hates coding");
  } else {
    console.log("Charlie has an unknown opinion");
  }
}

doILikeCoding("True");

function tallEnoughToRide(height) {
  if (height >= 180) {
    console.log("You are tall enough");
  } else {
    console.log("You are not tall enough");
  }
}

tallEnoughToRide(179);

const heights = [180, 181, 182, 183];

for (let index = 0; index < heights.length; index++) {
  tallEnoughToRide(heights[index]);
}

function printNumbers(limit) {
    let answer = 0;
  for (let number = 0; number < limit; number++) {
    if (number % 3 == 0 || number % 5 == 0) {
      answer = answer + number;
    }
  }
  console.log(answer)
}
printNumbers(1500);
// printNumbers("fifty");

// const countries = ["Australia", "New Zealand", "Japan", "Indonesia"]
// // for (element of array)
// for (const country of countries) {
//     console.log("Name:" + country)
// }


