// ============================================================
// PRACTICE 16 — Functions (declarations, four types, expressions,
//               arrow functions, IIFE)
// ============================================================
// Run with: node practice/16_functions.js

// ============================================================
// Q1: Write a function declaration `sayHello(name)` that logs
//     "Hello, <name>". Call it with "Pramod" and "Siba".
// ============================================================

// Write your code here:

// ============================================================
// Q2: Write a function `getResult(score)` that RETURNS "pass" if
//     score >= 70, otherwise "fail" (use the ternary operator).
//     Call it with 85 and 45 and print both results.
// ============================================================

// Write your code here:

// ============================================================
// Q3: Predict: What does this log, and what does `output` equal?
//     function greet() {
//       console.log("Hi");
//     }
//     let output = greet();
//     console.log(output);
//     Explain in a comment, then test by running.
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// Q4: Write all FOUR function types:
//     Type 1: no param, no return  — logs "Opening browser..."
//     Type 2: param, no return     — logs "Hi, <name>"
//     Type 3: no param, returns    — returns "staging"
//     Type 4: param, returns       — returns a + b
//     Call each one.
// ============================================================

// Write your code here:

// ============================================================
// Q5: Write the SAME function `doubleMe(a)` three ways:
//     1. a function declaration
//     2. a function expression assigned to a const
//     3. an arrow function with implicit return
//     Call all three with 10 and print each result.
// ============================================================

// Write your code here:

// ============================================================
// Q6: Convert these to arrow functions:
//     function getEnv() { return "staging"; }
//     function multiply(a, b) { return a * b; }
//     function isEven(n) { return n % 2 === 0; }
//     Print the results of calling each arrow.
// ============================================================

// Write your code here:

// ============================================================
// Q7: Write an arrow function `getResult(score)` with a BLOCK
//     body (braces) that returns "Pass" when score > 70 and
//     "fail" otherwise. Call it with 78 and 43.
//     Explain in a comment why the braces require `return`.
// ============================================================

// Write your code here:
// Your explanation: braces mean a block body, so __________

// ============================================================
// Q8: Write a real test helper: an arrow `isSuccess(status)`
//     that RETURNS a boolean: true when status >= 200 AND
//     status < 300 (note: 300 is a redirect, not success).
//     Print isSuccess(200), isSuccess(204), and isSuccess(300).
// ============================================================

// Write your code here:

// ============================================================
// Q9: Write an IIFE that logs "Setup complete" — try both the
//     classic form and the arrow form.
//     Explain in a comment why the wrapping parentheses are needed.
// ============================================================

// Write your code here:
// Your explanation: the parens force `function` to be read as an
// ________________ (expression/declaration), so it can be called
// immediately.

// ============================================================
// Q10: Predict: Which of these throws an error and why?
//      double(5);                       // call BEFORE declaration
//      function double(n) { return n * 2; }
//
//      triple(5);                       // call BEFORE expression
//      const triple = function (n) { return n * 3; };
//
//      Explain in a comment, then test by running.
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
function sayHello(name) {
  console.log("Hello, " + name);
}
sayHello("Pramod");
sayHello("Siba");

// A2:
function getResult(score) {
  return score >= 70 ? "pass" : "fail";
}
console.log(getResult(85)); // "pass"
console.log(getResult(45)); // "fail"

// A3:
// It logs "Hi" once (inside greet), then logs undefined.
// greet() has no return statement, so its value is undefined —
// console.log inside the function does NOT return a value.

// A4:
function openBrowser() {              // Type 1
  console.log("Opening browser...");
}
function greetByName(name) {          // Type 2
  console.log("Hi, " + name);
}
function getEnv() {                   // Type 3
  return "staging";
}
function add(a, b) {                  // Type 4
  return a + b;
}
openBrowser();
greetByName("Pramod");
console.log(getEnv());   // "staging"
console.log(add(4, 5));  // 9

// A5:
function doubleMe(a) { return a * 2; }                  // declaration
const doubleMe1 = function (a) { return a * 2; };        // expression
const doubleMe2 = (a) => a * 2;                          // arrow
console.log(doubleMe(10), doubleMe1(10), doubleMe2(10)); // 20 20 20

// A6:
const getEnvArrow = () => "staging";
const multiply = (a, b) => a * b;
const isEven = (n) => n % 2 === 0;
console.log(getEnvArrow()); // "staging"
console.log(multiply(3, 4)); // 12
console.log(isEven(8));      // true

// A7:
const getResult2 = (score) => {
  if (score > 70) return "Pass";
  return "fail";
};
console.log(getResult2(78)); // "Pass"
console.log(getResult2(43)); // "fail"
// Braces make it a block body; a block body needs an explicit
// return, otherwise the arrow silently returns undefined.

// A8:
const isSuccess = (status) => status >= 200 && status < 300;
console.log(isSuccess(200)); // true
console.log(isSuccess(204)); // true
console.log(isSuccess(300)); // false — 300 is a redirect

// A9:
(function () {
  console.log("Setup complete");
})();
(() => {
  console.log("Setup complete");
})();
// The wrapping parens force `function` to be parsed as an
// expression, not a declaration. Only an expression can be
// invoked immediately — `function(){}()` alone is a SyntaxError.

// A10:
// double(5) works — function declarations are HOISTED, so the
// call before the line is fine.
// triple(5) throws ReferenceError — a const function expression
// is NOT hoisted, so it is in the temporal dead zone until the
// const line runs.
*/
