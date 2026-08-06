// ============================================================
// PRACTICE 05 — Assignment & Arithmetic Operators
// ============================================================
// Run with: node practice/05_assignment_and_arithmetic_operators.js

// ============================================================
// Q1: Start with let counter = 10. Then:
//     - Add 5 using +=
//     - Subtract 3 using -=
//     - Multiply by 2 using *=
//     - Divide by 4 using /=
//     - Get remainder dividing by 3 using %=
//     Print counter after each step.
// ============================================================

// Write your code here:
let counter = 10
console.log(counter) // 10
counter += 5
console.log(counter) // 15
counter -= 3
console.log(counter) // 12
counter *= 2
console.log(counter) // 24
counter /= 4
console.log(counter) // 6
counter %= 3
console.log(counter) // 0

// ============================================================
// Q2: Write code that checks if a number is even or odd using %.
//     Print "Even" or "Odd" for: 7, 24, 101
// ============================================================

// Write your code here:
arr = [7,24,101]
for (let i =0; i < arr.length; i++){
    if (arr[i] % 2 == 0){
        console.log("Even")
    } else{
        console.log("Odd")
    }
}

// ============================================================
// Q3: Write code that calculates:
//     - 2 raised to the power 10 
//     - 3 raised to the power 4
//     - Square root of 144 
//     Print all three.
// ============================================================

// Write your code here:
console.log(2**10)
console.log(3**4)
console.log(144**0.5)


// ============================================================
// Q4: Predict what happens. Then explain in a comment.
    // let value = 10;
    // value = "now I'm a string";
    // console.log(typeof value);
// ============================================================

// Your PREDICTION: String
// Your EXPLANATION: value got reassigned to a string in the second line


// ============================================================
// Q5: You're testing an e-commerce checkout. The cart has:
//     itemPrice = 499, quantity = 3, discount = 50, taxRate = 0.18
//     Calculate: subtotal, afterDiscount, taxAmount, finalTotal.
//     Print each step.
// ============================================================

// Write your code here:
let itemPrice = 499
let quantity = 3
let discount = 50
let taxRate = 0.18

let subtotal = itemPrice*quantity
let afterDiscount = subtotal - discount
let taxAmount = afterDiscount*taxRate
let finalTotal = taxAmount+afterDiscount

console.log(subtotal, afterDiscount, taxAmount, finalTotal)

// ============================================================
// Q6: What is the difference between / and %?
//     Write an example showing both for the numbers 17 and 5.
//     Print the result and the explanation.
// ============================================================

// Write your code here:
console.log(17/5);
console.log(17%5);


// ============================================================
// Q7: Fix the bug: This code should calculate the year-over-year growth
//     percentage. Last year = 1500, this year = 1800.
//     The following code has a bug — find and fix it.
// ============================================================

// Write your code here:
let lastYear = 1500;
let thisYear = 1800;
let growth = ((thisYear - lastYear) / lastYear) * 100; // BUG: missing parentheses
console.log('Growth:', growth, '%'); // should be 20%


// ============================================================
// Q8: Write code that takes a number of seconds and prints
//     minutes and remaining seconds.
//     Input: 125 → "2 minutes and 5 seconds"
//     Input: 63  → "1 minutes and 3 seconds"
//     HINT: Use / and %.
// ============================================================

// Write your code here:
let seconds = 125
let extra_seconds = seconds % 60
let minutes = (seconds-extra_seconds)/60
console.log(`${minutes} minutes and ${extra_seconds} seconds`);


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let counter = 10;
counter += 5;  console.log(counter); // 15
counter -= 3;  console.log(counter); // 12
counter *= 2;  console.log(counter); // 24
counter /= 4;  console.log(counter); // 6
counter %= 3;  console.log(counter); // 0

// A2:
let n = 7;
console.log(n, n % 2 === 0 ? 'Even' : 'Odd'); // Odd
n = 24;
console.log(n, n % 2 === 0 ? 'Even' : 'Odd'); // Even
n = 101;
console.log(n, n % 2 === 0 ? 'Even' : 'Odd'); // Odd

// A3:
console.log(2 ** 10);     // 1024
console.log(3 ** 4);      // 81
console.log(144 ** 0.5);  // 12

// A4:
// typeof value → "string"
// JavaScript is dynamically typed — a variable can hold any type.
// Reassigning changes the type. This is both powerful and dangerous.
let value = 10;
value = "now I'm a string";
console.log(typeof value); // "string"

// A5:
let itemPrice    = 499;
let quantity     = 3;
let discount     = 50;
let taxRate      = 0.18;
let subtotal     = itemPrice * quantity;       // 1497
let afterDiscount = subtotal - discount;       // 1447
let taxAmount    = afterDiscount * taxRate;    // 260.46
let finalTotal   = afterDiscount + taxAmount;  // 1707.46
console.log('Subtotal:', subtotal);
console.log('After Discount:', afterDiscount);
console.log('Tax Amount:', taxAmount);
console.log('Final Total:', finalTotal);

// A6:
// / = division (quotient); % = modulus (remainder)
console.log('17 / 5 =', 17 / 5); // 3.4   — how many times 5 fits into 17
console.log('17 % 5 =', 17 % 5); // 2     — what's left over after 3 full 5's

// A7:
// Bug: missing parentheses — lastYear / lastYear evaluates first, giving 1 * 100.
// Fix: wrap (thisYear - lastYear) in parentheses.
let growth2 = (thisYear - lastYear) / lastYear * 100;
console.log('Growth:', growth2, '%'); // 20 %

// A8:
let totalSeconds = 125;
let minutes = Math.floor(totalSeconds / 60);
let seconds = totalSeconds % 60;
console.log(`${minutes} minutes and ${seconds} seconds`);
*/
