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
let age = 21
console.log((age>=18)?"yes":"no")
age = 16
console.log((age>=18)?"yes":"no")
// ============================================================
// Q2: Write a ternary that prints "✅ PASS" if actualStatusCode
//     equals expectedStatusCode, otherwise prints "❌ FAIL".
//     Test with: actual=200, expected=200 AND actual=404, expected=200.
// ============================================================

// Write your code here:
let actualStatusCode, expectedStatusCode
actualStatusCode = 200
expectedStatusCode = 200
console.log((actualStatusCode === expectedStatusCode)?"✅ PASS":"❌ FAIL")
actualStatusCode = 404
expectedStatusCode = 200
console.log((actualStatusCode === expectedStatusCode)?"✅ PASS":"❌ FAIL")

// ============================================================
// Q3: A Playwright test should launch Chrome in headless mode
//     when running in CI (isCI = true), otherwise headed mode.
//     Test both cases.
// ============================================================

// Write your code here:
let isCI=true
console.log(isCI==true?"headless mode": "headed mode")
isCI=false
console.log(isCI==true?"headless mode": "headed mode")


// ============================================================
// Q4: An API response time is 450ms. The SLA is 500ms.
//     Write a ternary that prints "Within SLA ✅" or "SLA breached ❌".
//     Test with 450 AND 600.
// ============================================================

// Write your code here:
let responsetime = 450
let SLA = 500
console.log(responsetime <= SLA ? "Within SLA ✅" : "SLA breached ❌")
responsetime = 600
console.log(responsetime <= SLA ? "Within SLA ✅" : "SLA breached ❌")

// ============================================================
// Q5: This code works, but it's REDUNDANT. Explain why, then
//     write the simpler one-line version.
//     let result = condition ? true : false;
//     (Assume `condition` is already a boolean.)
// ============================================================

// Your EXPLANATION + FIX:
//since condition is already a boolean we dont need to again write a ternary operation, we can directly use it as a variable
let condition = true
let result = condition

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
let codes = [200, 301, 404, 500]
for (let i=0 ; i < codes.length; i++){
  code = codes[i]
  console.log((code >=100 && code <=299)? "Success": (
            (code >=300 && code <=399)? "Redirect":(
            (code >=400 && code <=499)? "Client Error":(
            (code >=500)? "Server Error": "Invalid"
          )
        )
      )
    )
}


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
let temperatures = [42, 35, 25, 15, 5]
for (let i=0 ; i < temperatures.length; i++){
  temperature = temperatures[i]
  console.log((temperature >=40)? "Very Hot": (
            (temperature >=30 )? "Hot":(
            (temperature >=20 )? "Warm":(
            (temperature >=10)? "Cool": "Cold"
          )
        )
      )
    )
}

// ============================================================
// Q8: When should you NOT use a nested ternary?
//     Write a 2-3 line comment.
// ============================================================

// Your answer:
//when we have complex logic or too many conditions its better to avoid nested ternary operators to improve readability.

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
