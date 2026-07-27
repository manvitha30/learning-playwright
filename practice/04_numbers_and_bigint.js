// ============================================================
// PRACTICE 04 — Number Formats, BigInt, Infinity, NaN
// ============================================================
// Run with: node practice/04_numbers_and_bigint.js

// ============================================================
// Q1: Write the number 42 in all five formats:
//     decimal, binary, octal, hexadecimal, exponential
//     Print each one with console.log. All should show 42.
// ============================================================

// Write your code here:



// ============================================================
// Q2: Write the number 10,00,000 (one million) using a numeric separator.
//     Print it. Expected: 1000000
// ============================================================

// Write your code here:


// ============================================================
// Q3: What is Number.MAX_SAFE_INTEGER? Print it.
//     Then write a number ONE larger than it and print both.
//     Does the larger number lose precision? Write a comment explaining.
// ============================================================

// Write your code here:


// ============================================================
// Q4: Create a BigInt value that cannot fit in a regular Number.
//     Use a large integer (e.g., 123456789012345678901234567890n).
//     Print it and its typeof.
// ============================================================

// Write your code here:


// ============================================================
// Q5: Predict the output of each line:
//     1 / 0
//     -1 / 0
//     0 / 0
//     typeof Infinity
//     'hello' * 3
//     typeof NaN
// ============================================================

// Your PREDICTION:
// 1 / 0          → _________________
// -1 / 0         → _________________
// 0 / 0          → _________________
// typeof Infinity → _________________
// 'hello' * 3    → _________________
// typeof NaN     → _________________

// console.log(1 / 0);
// console.log(-1 / 0);
// console.log(0 / 0);
// console.log(typeof Infinity);
// console.log('hello' * 3);
// console.log(typeof NaN);


// ============================================================
// Q6: Write a function that takes a number and returns:
//     - "Finite" if it's a finite number
//     - "Infinity" if it's Infinity or -Infinity
//     - "NaN" if it's NaN
//     HINT: Use isFinite() and isNaN() or Number.isFinite() / Number.isNaN()
//     Test with: 42, 1/0, 0/0
// ============================================================

// Write your code here:


// ============================================================
// Q7: Why does NaN !== NaN return true?
//     Write a 1-2 line comment explaining.
//     Then write code that correctly checks if a value is NaN.
// ============================================================

// Your EXPLANATION:

// Write code to correctly check for NaN:


// ============================================================
// Q8: API test scenario: You have a response body with a numeric field
//     that might be missing (undefined), null, or a number.
//     Write a check that prints "Valid number" only if the value is
//     a finite number, "Invalid" otherwise.
//     Test with: 200, null, undefined, Infinity, NaN, "200"
// ============================================================

// Write your code here:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let decimal = 42;
let binary  = 0b101010;
let octal   = 0o52;
let hex     = 0x2A;
let exp     = 4.2e1;
console.log(decimal, binary, octal, hex, exp); // 42 42 42 42 42

// A2:
let million = 1_000_000;
console.log(million); // 1000000

// A3:
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991 (2^53 - 1)
let beyondSafe = Number.MAX_SAFE_INTEGER + 1;
console.log(beyondSafe); // 9007199254740992
let beyondSafe2 = Number.MAX_SAFE_INTEGER + 2;
console.log(beyondSafe2); // 9007199254740992 — SAME as +1! Precision lost.
// Beyond MAX_SAFE_INTEGER, integers can't all be represented distinctly.
// Use BigInt for integers larger than 2^53 - 1.

// A4:
let bigNum = 123456789012345678901234567890n;
console.log(bigNum, typeof bigNum); // 123456789012345678901234567890n "bigint"

// A5:
// 1 / 0          → Infinity
// -1 / 0         → -Infinity
// 0 / 0          → NaN
// typeof Infinity → "number"
// 'hello' * 3    → NaN
// typeof NaN     → "number"

// A6:
function classifyNumber(n) {
  if (Number.isNaN(n)) return 'NaN';
  if (!Number.isFinite(n)) return 'Infinity';
  return 'Finite';
}
console.log(classifyNumber(42));    // Finite
console.log(classifyNumber(1 / 0)); // Infinity
console.log(classifyNumber(0 / 0)); // NaN

// A7:
// NaN represents an unrepresentable value. Two unrepresentable values
// are not necessarily the same, so NaN !== NaN by IEEE 754 spec.
// Correct check: Number.isNaN(value) or value !== value
console.log(Number.isNaN(NaN)); // true

// A8:
function isValidNumber(val) {
  if (typeof val === 'number' && Number.isFinite(val)) {
    console.log('Valid number');
  } else {
    console.log('Invalid');
  }
}
isValidNumber(200);        // Valid number
isValidNumber(null);       // Invalid
isValidNumber(undefined);  // Invalid
isValidNumber(Infinity);   // Invalid
isValidNumber(NaN);        // Invalid
isValidNumber('200');      // Invalid (string, not number)
*/
