// ============================================================
// PRACTICE 14 — User Input (readline, fs, prompt/Number)
// ============================================================
// Run with: node practice/14_user_inputs.js
// Uses only Node.js built-ins (readline, fs) — no install needed.
// NOTE: The 'prompt()' browser function in 08_chapter_UserInputs
// does NOT exist in Node.js. In Node we use 'readline' instead.

// ============================================================
// Q1: Read a name using Node's built-in 'readline', then print:
//     "Hello, <name>!".
//     HINT: Copy the setup from 08_chapter_UserInputs/49_Node_UI.js
//     and change what you ask for.
// ============================================================

// Write your code here:

// ============================================================
// Q2: Read a NUMBER using readline, convert it to a number with
//     Number(), then print whether it is EVEN or ODD.
// ============================================================

// Write your code here:

// ============================================================
// Q3: Using readline, ask the user to enter TWO numbers, then
//     print their sum. Remember to convert BOTH inputs.
//     HINT: Ask the first question, then ask the second INSIDE
//     the first callback.
// ============================================================

// Write your code here:

// ============================================================
// Q4: Convert the below browser code (which uses prompt) to a
//     version that works in Node.js using readline.
//
//     BROWSER VERSION:
//     let age = prompt("Enter your age:");
//     age = Number(age);
//     if (age >= 18) {
//       console.log("Adult");
//     } else {
//       console.log("Minor");
//     }
// ============================================================

// Write your code here:

// ============================================================
// Q5: Using readline, read the user's name and repeatedly greet
//     them with a for loop 3 times:
//     "Hi <name>! (1)" ... "(2)" ... "(3)"
// ============================================================

// Write your code here:

// ============================================================
// Q6: Using the built-in fs module (like 08/51_Fs.js), read an
//     entire line from stdin and print:
//     "You typed: <input>".
//     HINT: require('fs').readFileSync(0, 'utf8')
// ============================================================

// Write your code here:

// ============================================================
// Q7: Write a small readline quiz: ask "What is 5 + 3?",
//     read the answer, convert to a number, and print
//     "Correct!" if it equals 8, otherwise "Wrong! The answer is 8".
// ============================================================

// Write your code here:

// ============================================================
// Q8: THINKING QUESTION — no code needed.
//     Explain in a comment: why does 'prompt()' from the chapter
//     NOT work when you run a file with plain 'node'?
// ============================================================

// Your answer: prompt() does not work in Node because __________

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter your name: ", (name) => {
  console.log("Hello, " + name + "!");
  rl.close();
});

// A2:
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter a number: ", (input) => {
  const num = Number(input);
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }
  rl.close();
});

// A3: ask the second question INSIDE the first callback
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter first number: ", (a) => {
  rl.question("Enter second number: ", (b) => {
    const sum = Number(a) + Number(b);
    console.log("Sum = " + sum);
    rl.close();
  });
});

// A4:
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter your age: ", (input) => {
  const age = Number(input);
  if (age >= 18) {
    console.log("Adult");
  } else {
    console.log("Minor");
  }
  rl.close();
});

// A5:
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Enter your name: ", (name) => {
  for (let i = 1; i <= 3; i++) {
    console.log("Hi " + name + "! (" + i + ")");
  }
  rl.close();
});

// A6:
const data = require("fs").readFileSync(0, "utf8");
console.log("You typed: " + data);

// A7:
const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("What is 5 + 3? ", (answer) => {
  if (Number(answer) === 8) {
    console.log("Correct!");
  } else {
    console.log("Wrong! The answer is 8");
  }
  rl.close();
});

// A8:
// prompt() is a BROWSER API (part of the 'window' object). Node.js
// is a server-side JavaScript runtime and does not include the DOM
// or window, so 'prompt' is undefined when running with plain 'node'.
// In Node we use 'readline' (or 'fs.readFileSync(0)') instead.
*/
