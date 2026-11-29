//  Q1    //
// var name = window.prompt("Enter your name");
// var age = window.prompt("Enter your age");
// var birthyear = 2026 - age;
// console.log("Hello " + name + " ! you are " + age + " years old and you were born around " + birthyear );


//  Q2   //
// var egp = Number(window.prompt("Enter amount in egp")) 
// var usd = egp / 47.22
// var gbp = egp / 61.95
// var eur = egp / 54.35
// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");


//  Q3    //
// var num = Number(window.prompt("Enter a number:"));

// if (num % 2 == 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }



//  Q4    //
// var hour = 8;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// } 
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// } 
// else {
//     console.log("Good evening!");
// }





//   Q5     //
// var score1 = Number(window.prompt("Enter first score:"));
// var score2 = Number(window.prompt("Enter second score:"));
// var score3 = Number(window.prompt("Enter third score:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average + ", Status: Pass");
// } else {
//     console.log("Average: " + average + ", Status: Fail");
// }



//   Q6   //
// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");

// var result;

// switch (operator) {
//     case "+":
//         result = num1 + num2;
//         console.log(num1 + " + " + num2 + " = " + result);
//         break;

//     case "-":
//         result = num1 - num2;
//         console.log(num1 + " - " + num2 + " = " + result);
//         break;

//     case "*":
//         result = num1 * num2;
//         console.log(num1 + " * " + num2 + " = " + result);
//         break;

//     case "/":
//         result = num1 / num2;
//         console.log(num1 + " / " + num2 + " = " + result);
//         break;

//     default:
//         console.log("Invalid operator");
// }


//    Q7  //
// var num = Number(window.prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }




//   Q8   //
// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }



//    Q9   //
// var result = 1;

// for (var i = 5; i >= 1; i--) {
//     result = result * i;
// }

// console.log(result);


//    Q10  //
// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);


//    Q11   //
// var num1 = Number(window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


//    Q12   //
// var age = Number(window.prompt("Enter your age:"));
// var ticket = window.prompt("Do you have a ticket?");
// var hasTicket = Boolean(ticket === "yes");

// if (age >= 18 || hasTicket) {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }



//    Q13   //
// var a = Number(window.prompt("Enter first number:"));
// var b = Number(window.prompt("Enter second number:"));
// var c = Number(window.prompt("Enter third number:"));

// if (a > b) {
//     if (a > c) {
//         console.log("Largest number is: " + a);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// } else {
//     if (b > c) {
//         console.log("Largest number is: " + b);
//     } else {
//         console.log("Largest number is: " + c);
//     }
// }


//    Q14   //
// var hours = Number(window.prompt("Enter hours worked:"));
// var rate = Number(window.prompt("Enter hourly rate:"));
// var regular;
// var overtime;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


//    Q15   //
// var weight = Number(window.prompt("Enter your weight:"));
// var height = Number(window.prompt("Enter your height"));

// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
// } else if (bmi <= 24.9) {
//     console.log("BMI: " + bmi + " - Normal weight");
// } else if (bmi <= 29.9) {
//     console.log("BMI: " + bmi + " - Overweight");
// } else {
//     console.log("BMI: " + bmi + " - Obese");
// }


//    Q16   //
// var amount = Number(window.prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }
// var total = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + total);


//    Q17   //
// var operation = Number(window.prompt("1:Balance, 2:Withdraw, 3:Deposit"));
// var currentBalance = 500;
// var amount;

// switch (operation) {
//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(window.prompt("Enter amount to withdraw:"));
//         currentBalance = currentBalance - amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         break;

//     case 3:
//         amount = Number(window.prompt("Enter amount to deposit:"));
//         currentBalance = currentBalance + amount;
//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }


//    Q18   //
// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     } else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else {
//         console.log(i);
//     }
// }


//    Q19   //
// var rows = Number(window.prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }


//    Q20   //
// var num = window.prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);