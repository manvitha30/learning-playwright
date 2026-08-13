// ============================================================
// PRACTICE 07 — String Operators & Template Literals
// ============================================================
// Run with: node practice/07_string_operators_and_templates.js

// ============================================================
// Q1: Concatenate "Hello" and " World" using + and print.
//     Then append "!" using += and print again.
// ============================================================

// Write your code here:
let string = "Hello" +" "+ "World"
console.log(string)
console.log(string += "!")

// ============================================================
// Q2: Predict the output. Explain WHY.
//     console.log(1 + 2);
//     console.log(1 + "2");
//     console.log("1" + 2);
//     console.log("1" + "2");
// ============================================================

// Your PREDICTION + EXPLANATION:
// 1 + 2   → 3
// 1 + "2" → 12 because since 2 is a string 1 is also assumed to be a string
// "1" + 2 → 12 because since 1 is a string 2 is also assumed to be a string
// "1"+"2" → 12 because both the operands are strings

// console.log(1 + 2);
// console.log(1 + "2");
// console.log("1" + 2);
// console.log("1" + "2");


// ============================================================
// Q3: Write a template literal that takes variables
//     testName = "Login Test", status = "passed", duration = 1250
//     and prints:
//     "Test: Login Test | Status: passed | Duration: 1250ms"
// ============================================================

// Write your code here:
let testName = "Login Test", status = "passed", duration = 1250
console.log(`Test: ${testName} | Status: ${status} | Duration: ${duration}ms`)

// ============================================================
// Q4: Print three values using console.log with commas (not +):
//     "Browser:", "Chromium", " | Headless:", true
//     What separator does console.log add between arguments?
// ============================================================

// Write your code here:
// Your answer: console.log adds "space" between arguments


// ============================================================
// Q5: Write a multi-line string using template literals (backticks)
//     that produces:
//     Test Report:
//     ===============
//     Total: 10
//     Passed: 8
//     Failed: 2
// ============================================================

// Write your code here:
let passed = 8, failed = 2
console.log(`
    Test Report:
    ===============
    Total: ${passed+failed}
    Passed: ${passed}
    Failed: ${failed}
    `)


// ============================================================
// Q6: You're building a dynamic API URL. Given:
//     environment = "staging"
//     endpoint = "users"
//     Write a template literal that builds:
//     "https://staging-api.example.com/users"
//     Then change environment to "prod" and rebuild.
// ============================================================

// Write your code here:
let  environment = "staging"
let  endpoint = "users"

console.log(`https://${environment}-api.example.com/${endpoint}`)
environment = "prod"
console.log(`https://${environment}-api.example.com/${endpoint}`)


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let greeting = 'Hello' + ' World';
console.log(greeting);
greeting += '!';
console.log(greeting); // Hello World!

// A2:
// 1 + 2   → 3     (both numbers → addition)
// 1 + "2" → "12"  (one string → both become strings → concatenation)
// "1" + 2 → "12"  (same — first is string, coerces second)
// "1"+"2" → "12"  (both strings → concatenation)
// KEY RULE: If EITHER operand is a string, + does concatenation, not addition.

// A3:
let testName = 'Login Test', status = 'passed', duration = 1250;
console.log(`Test: ${testName} | Status: ${status} | Duration: ${duration}ms`);

// A4:
console.log('Browser:', 'Chromium', '| Headless:', true);
// console.log adds a SPACE between arguments

// A5:
console.log(`Test Report:
===============
Total: 10
Passed: 8
Failed: 2`);

// A6:
let environment = 'staging';
let endpoint = 'users';
console.log(`https://${environment}-api.example.com/${endpoint}`);
environment = 'prod';
console.log(`https://${environment}-api.example.com/${endpoint}`);
*/
