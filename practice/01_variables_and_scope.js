// ============================================================
// PRACTICE 01 — Variables & Scope (let, var, const, hoisting)
// ============================================================
// Read each Q, write your answer, then run with: node practice/01_variables_and_scope.js
// The answers are below the 'ANSWERS' separator — don't peek!

// ============================================================
// Q1: Fix the bug below so the for-loop prints 0, 1, 2, 3, 4
//     and the final console.log prints 5. (var → let)
// ============================================================

// Write your code here:
let i = 0
for (; i < 5; i++) {
  console.log(i);
}
console.log('Final i:', i); // should be 5


// ============================================================
// Q2: Fix the code so the function prints "Hello from inside the function!"
//     even though it's called before its declaration.
// ============================================================

// Write your code here:
sayHello();
function sayHello() {
  console.log('Hello from inside the function!');
}

// ============================================================
// Q3: Declare a const named MAX_LOGIN_ATTEMPTS and set it to 5.
//     Then try to reassign it to 3 and print both attempts.
//     Which line throws an error? Comment out the failing line.
// ============================================================

// Write your code here:
const MAX_LOGIN_ATTEMPTS = 5;
//MAX_LOGIN_ATTEMPTS = 3;
console.log(MAX_LOGIN_ATTEMPTS)


// ============================================================
// Q4: What will the following print? Write your prediction,
//     then run the file and compare.
// ============================================================

// Write your PREDICTION here: _________________

console.log('Q4 — Before block');
{
  var x = 'var-x';
  let y = 'let-y';
  const z = 'const-z';
  console.log('  Inside block:', x, y, z);
}
console.log('  Outside block x:', x);
// console.log('  Outside block y:', y); // let scope is inside the block only
// console.log('  Outside block z:', z); // const scope is inside the block only


// ============================================================
// Q5: Declare two let variables — name and age — then reassign age.
//     Print a sentence using template literal.
//     Expected: "My name is Manvitha and I am 25 years old"
// ============================================================

// Write your code here:
let name = 'Manvitha'
let age = 29
console.log(`My name is ${name} and I am ${age} years old`)

// ============================================================
// Q6: What does 'let' give you that 'var' does NOT?
//     Write a 1-2 line comment.
// ============================================================

// Your answer:
// block scopping is achievable by let which is not given by var

// ============================================================
// Q7: Write a piece of code that demonstrates that 'var' leaks out of a block
//     but 'let' stays inside. Use { } for a bare block.
// ============================================================

// Write your code here:

{
  let a = 10
  var b = 20
}
console.log(`b is ${b}`)
// console.log(`a is ${a}`)



// ============================================================
// Q8: Predict what happens when you run this code. Then fix it so both
//     console.log statements work without error.
//     HINT: Which declaration gets hoisted? Which doesn't?
// ============================================================

// Write your PREDICTION: _________________

// console.log(beforeLet); // what happens here?
// let beforeLet = 10;

console.log(beforeVar); // what does this print? --> undefined
var beforeVar = 20;


// ============================================================
// ANSWERS — Don't scroll past until you've tried all questions!
// ============================================================

// ============================================================
// A1: Replace 'var i' with 'let i'.
//     let is block-scoped — the loop variable doesn't leak.
// ============================================================
/*
for (let i = 0; i < 5; i++) {
  console.log(i);
}
console.log('Final i:', 5);
*/

// ============================================================
// A2: Function declarations are hoisted fully (name + body).
//     So you can call sayHello() before its definition.
// ============================================================
/*
sayHello();

function sayHello() {
  console.log('Hello from inside the function!');
}
*/

// ============================================================
// A3: const cannot be reassigned — line 3 throws TypeError.
// ============================================================
/*
const MAX_LOGIN_ATTEMPTS = 5;
console.log('Before:', MAX_LOGIN_ATTEMPTS); // 5
// MAX_LOGIN_ATTEMPTS = 3; // ❌ TypeError: Assignment to constant variable
console.log('After:', MAX_LOGIN_ATTEMPTS); // would be 5 if the above is commented
*/


// ============================================================
// A4: var 'x' leaks out → 'var-x'. let 'y' and const 'z' are block-scoped →
//     ReferenceError if uncommented.
// ============================================================
/*
// Uncommented output:
// Q4 — Before block
//   Inside block: var-x let-y const-z
//   Outside block x: var-x
//   Outside block y: ReferenceError: y is not defined
*/

// ============================================================
// A5:
// ============================================================
/*
let name = 'Manvitha';
let age = 24;
age = 25;
console.log(`My name is ${name} and I am ${age} years old`);
*/

// ============================================================
// A6: let is block-scoped; var is function-scoped. A let inside
//     { } or a for loop doesn't leak outside. var does.
// ============================================================

// ============================================================
// A7:
// ============================================================
/*
{
  var leak = 'I escape!';
  let stay = 'I stay inside';
}
console.log(leak);  // 'I escape!' — var leaks out of the block
// console.log(stay); // ReferenceError — let is block-scoped
*/

// ============================================================
// A8: console.log(beforeVar) prints undefined (var is hoisted without its value).
//     console.log(beforeLet) throws ReferenceError (let is hoisted but in TDZ).
// ============================================================
/*
console.log(beforeVar); // undefined — var hoisted, value not yet assigned
var beforeVar = 20;
*/
