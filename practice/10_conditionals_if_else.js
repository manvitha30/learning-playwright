// ============================================================
// PRACTICE 10 — Conditionals (if, else, else if, nested if)
// ============================================================
// Run with: node practice/10_conditionals_if_else.js

// ============================================================
// Q1: Write an if/else that prints "Adult" if age >= 18,
//     otherwise prints "Minor". Test with: 15, 18, 25.
// ============================================================

// Write your code here:


// ============================================================
// Q2: Write an else-if ladder that maps a test score to a grade:
//     >= 90 → "A"
//     >= 80 → "B"
//     >= 70 → "C"
//     >= 60 → "D"
//     < 60  → "F"
//     Test with: 95, 85, 72, 60, 45.
//     HINT: Order matters — highest range first!
// ============================================================

// Write your code here:


// ============================================================
// Q3: Write a nested if: a person can enter a club if age > 18.
//     If they can enter AND age > 25, they can also drink.
//     Print the appropriate message for each scenario.
//     Test with: age = 16, 20, 27.
// ============================================================

// Write your code here:


// ============================================================
// Q4: Fix the bug in this else-if ladder. What's wrong?
//     let score = 85;
//     if (score >= 60) {
//       console.log('Grade D');
//     } else if (score >= 70) {
//       console.log('Grade C');
//     } else if (score >= 80) {
//       console.log('Grade B');
//     }
// ============================================================

// Your EXPLANATION + FIX:


// ============================================================
// Q5: Write a condition that prints "Skipping test" if either:
//     - skipTests flag is true
//     - environment is NOT "production"
//     Print "Running test" otherwise.
//     Test 3 scenarios.
// ============================================================

// Write your code here:


// ============================================================
// Q6: A login test has three checks. Write nested if statements that:
//     - If username is "admin" → check password
//       - If password is "secret123" → print "Login successful"
//       - Else → print "Wrong password"
//     - Else → print "User not found"
//     Test: admin/secret123, admin/wrong, user123/anything
// ============================================================

// Write your code here:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let age = 25;
if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}

// A2:
let score = 85;
if (score >= 90) {
  console.log('A');
} else if (score >= 80) {
  console.log('B');
} else if (score >= 70) {
  console.log('C');
} else if (score >= 60) {
  console.log('D');
} else {
  console.log('F');
}

// A3:
let age2 = 27;
if (age2 > 18) {
  console.log('Enter club');
  if (age2 > 25) {
    console.log('Can drink!');
  } else {
    console.log("Can't drink");
  }
} else {
  console.log('No entry');
}

// A4:
// The conditions are in the wrong order! '>= 60' catches everything first,
// so the later conditions (>= 70, >= 80) never run.
// Fix: reorder from highest to lowest (>= 90, >= 80, >= 70, >= 60).

// A5:
let skipTests = false, env = 'staging';
if (skipTests || env !== 'production') {
  console.log('Skipping test');
} else {
  console.log('Running test');
}

// A6:
let username = 'admin', password = 'secret123';
if (username === 'admin') {
  if (password === 'secret123') {
    console.log('Login successful');
  } else {
    console.log('Wrong password');
  }
} else {
  console.log('User not found');
}
*/
