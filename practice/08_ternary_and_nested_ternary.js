// ============================================================
// PRACTICE 08 — Ternary & Nested Ternary Operators
// ============================================================
// Run with: node practice/08_ternary_and_nested_ternary.js

// ============================================================
// Q1: Rewrite the following if/else as a ternary operator:
//     let canVote;
//     if (age >= 18) {
//       canVote = "Yes";
//     } else {
//       canVote = "No";
//     }
//     Test with age = 16 and age = 21.
// ============================================================

// Write your code here:


// ============================================================
// Q2: Write a ternary that prints "✅ PASS" if actualStatusCode
//     equals expectedStatusCode, otherwise prints "❌ FAIL".
//     Test with: actual=200, expected=200 AND actual=404, expected=200.
// ============================================================

// Write your code here:


// ============================================================
// Q3: A Playwright test should launch Chrome in headless mode
//     when running in CI (isCI = true), otherwise headed mode.
//     Use a ternary to set the browserMode variable.
//     Test both cases.
// ============================================================

// Write your code here:


// ============================================================
// Q4: An API response time is 450ms. The SLA is 500ms.
//     Write a ternary that prints "Within SLA ✅" or "SLA breached ❌".
//     Test with 450 AND 600.
// ============================================================

// Write your code here:


// ============================================================
// Q5: What's wrong with this code?
//     let result = condition ? true : false;
//     Write the correct version in one line.
// ============================================================

// Your EXPLANATION + FIX:


// ============================================================
// Q6: Use a NESTED ternary as a flat ladder to map an HTTP status
//     code to a category:
//     100-299 → "Success"
//     300-399 → "Redirect"
//     400-499 → "Client Error"
//     500+    → "Server Error"
//     Test with: 200, 301, 404, 500
// ============================================================

// Write your code here:


// ============================================================
// Q7: Use a nested ternary to map temperature readings:
//     >= 40 → "Very Hot"
//     >= 30 → "Hot"
//     >= 20 → "Warm"
//     >= 10 → "Cool"
//     < 10  → "Cold"
//     Test with: 42, 35, 25, 15, 5
// ============================================================

// Write your code here:


// ============================================================
// Q8: When should you NOT use a nested ternary?
//     Write a 2-3 line comment.
// ============================================================

// Your answer:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let age = 21;
let canVote = age >= 18 ? 'Yes' : 'No';
console.log(canVote);

// A2:
let actualStatusCode = 200, expectedStatusCode = 200;
console.log(actualStatusCode === expectedStatusCode ? '✅ PASS' : '❌ FAIL');

// A3:
let isCI = true;
let browserMode = isCI ? 'headless' : 'headed';
console.log('Browser mode:', browserMode);

// A4:
let responseTimeMs = 450, slaMs = 500;
console.log(responseTimeMs <= slaMs ? 'Within SLA ✅' : 'SLA breached ❌');

// A5:
// condition ? true : false is redundant — the condition is already a boolean.
// Fix: let result = condition;
let isActive = true;
let result = isActive; // just use the variable directly

// A6:
let statusCode = 404;
let category =
  statusCode < 300 ? 'Success' :
  statusCode < 400 ? 'Redirect' :
  statusCode < 500 ? 'Client Error' : 'Server Error';
console.log(category); // Client Error

// A7:
let temp = 35;
let feel =
  temp >= 40 ? 'Very Hot' :
  temp >= 30 ? 'Hot' :
  temp >= 20 ? 'Warm' :
  temp >= 10 ? 'Cool' : 'Cold';
console.log(feel); // Hot

// A8:
// Don't use nested ternary when:
// 1. Branches do more than return a value (side effects, logging) — use if/else.
// 2. There are more than ~4 branches — readability suffers.
// 3. Logic is complex — flat ternaries are great for lookups, bad for logic.
*/
