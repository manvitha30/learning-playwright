// ============================================================
// PRACTICE 06 — Comparison & Logical Operators
// ============================================================
// Run with: node practice/06_comparison_and_logical_operators.js

// ============================================================
// Q1: For each comparison, write your prediction (true/false), then verify.
//     5 === '5'
//     5 == '5'
//     '' == 0
//     '' === 0
//     '0' == 0
//     null == undefined
//     null === undefined
// ============================================================

// Your PREDICTION:
// 5 === '5'         → _____
// 5 == '5'          → _____
// '' == 0           → _____
// '' === 0          → _____
// '0' == 0          → _____
// null == undefined  → _____
// null === undefined → _____

// console.log(5 === '5');
// console.log(5 == '5');
// console.log('' == 0);
// console.log('' === 0);
// console.log('0' == 0);
// console.log(null == undefined);
// console.log(null === undefined);


// ============================================================
// Q2: Explain in 2-3 sentences: When should you use === instead of ==?
//     When is it OK to use ==?
// ============================================================

// Your EXPLANATION:


// ============================================================
// Q3: Predict the result of each — explain why it's a gotcha:
//     null >= 0
//     null > 0
//     null == 0
// ============================================================

// Your PREDICTION + EXPLANATION:
// null >= 0 → _____ because __________________________________
// null > 0  → _____ because __________________________________
// null == 0 → _____ because __________________________________

// console.log(null >= 0);
// console.log(null > 0);
// console.log(null == 0);


// ============================================================
// Q4: Write an AND (&&) check: a Playwright test should only run
//     if isLoggedIn AND hasPermission are both true.
//     Test with both true, only one true, both false.
// ============================================================

// Write your code here:


// ============================================================
// Q5: Write an OR (||) check: a user can access premium content if
//     they have an activeSubscription OR a freeTrial.
//     Test all combinations.
// ============================================================

// Write your code here:


// ============================================================
// Q6: Write a NOT (!) check: a feature flag should print
//     "Feature disabled" when isFeatureEnabled is false.
// ============================================================

// Write your code here:


// ============================================================
// Q7: What does the following evaluate to? Write your prediction.
//     true && false || true
//     true || false && false
//     HINT: && has higher precedence than ||
// ============================================================

// Your PREDICTION:
// true && false || true → _____
// true || false && false → _____

// console.log(true && false || true);
// console.log(true || false && false);


// ============================================================
// Q8: Write a single condition that prints "Valid input" only if
//     a variable is NOT null, NOT undefined, and NOT an empty string.
//     Use && and !==.
// ============================================================

// Write your code here:


// ============================================================
// Q9: A test assertion: actualValue is 200, expectedValue is 200.
//     Write a comparison that prints "PASS" or "FAIL".
//     Use !== for the check and a ternary.
// ============================================================

// Write your code here:


// ============================================================
// Q10: Predict what happens with broken transitivity:
//      '' == 0 is true, '0' == 0 is true, but '' == '0' is _____?
//      Explain WHY in a comment.
// ============================================================

// Your PREDICTION: '' == '0' → _____
// Your EXPLANATION:

// console.log('' == '0');


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
// 5 === '5'         → false  (different types)
// 5 == '5'          → true   (coerces '5' to 5)
// '' == 0           → true   (coerces '' to 0)
// '' === 0          → false  (different types)
// '0' == 0          → true   (coerces '0' to 0)
// null == undefined  → true   (special == rule)
// null === undefined → false  (different types)

// A2:
// Use === by default — it checks both value AND type without coercion.
// Use == ONLY when you want to check for null OR undefined in one shot (x == null).
// Loose equality causes silent bugs like '' == 0 being true.

// A3:
// null >= 0 → true   (>= coerces null to 0, so 0 >= 0 is true)
// null > 0  → false  (> coerces null to 0, so 0 > 0 is false)
// null == 0 → false  (== only equates null to undefined, nothing else)
// GOTCHA: relational operators (>=) and equality (==) use DIFFERENT coercion rules.

// A4:
let isLoggedIn = true, hasPermission = true;
if (isLoggedIn && hasPermission) {
  console.log('Test runs');
} else {
  console.log('Test skipped');
}

// A5:
let activeSubscription = false, freeTrial = true;
if (activeSubscription || freeTrial) {
  console.log('Access granted');
} else {
  console.log('Access denied');
}

// A6:
let isFeatureEnabled = false;
if (!isFeatureEnabled) {
  console.log('Feature disabled');
}

// A7:
// true && false || true → true   (true && false = false; false || true = true)
// true || false && false → true  (false && false = false; true || false = true)

// A8:
let input = 'hello';
if (input !== null && input !== undefined && input !== '') {
  console.log('Valid input');
}

// A9:
let actualStatusCode = 200, expectedStatusCode = 200;
let result = actualStatusCode !== expectedStatusCode ? '❌ FAIL' : '✅ PASS';
console.log(result);

// A10:
// '' == '0' → false
// WHY: Both are strings, so no coercion happens — JS compares the actual strings.
// '' is a zero-length string, '0' is a 1-length string — they're not equal.
// Transitivity breaks in JS's == operator (a==b and b==c does NOT mean a==c).
*/
