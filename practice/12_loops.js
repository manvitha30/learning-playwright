// ============================================================
// PRACTICE 12 — Loops (for, while, do...while, nested, break)
// ============================================================
// Run with: node practice/12_loops.js

// ============================================================
// Q1: Write a for loop that prints numbers 1 through 10.
// ============================================================

// Write your code here:


// ============================================================
// Q2: Write a for loop that prints all EVEN numbers from 2 to 20.
//     HINT: Use the loop variable or a condition inside the body.
// ============================================================

// Write your code here:


// ============================================================
// Q3: Write a while loop that starts at 10 and counts DOWN to 1.
//     Print each number.
// ============================================================

// Write your code here:


// ============================================================
// Q4: Predict: How many times does this loop body execute?
//     for (let i = 0; i > 1; i++) {
//       console.log(i);
//     }
//     Explain in a comment. Then test by running.
// ============================================================

// Your PREDICTION + EXPLANATION:


// ============================================================
// Q5: Predict: How many times does this loop execute?
//     for (let i = 0; ; i++) {
//       if (i === 5) break;
//       console.log(i);
//     }
// ============================================================

// Your PREDICTION: _____ times. It prints: ______________


// ============================================================
// Q6: Write a retry loop using while: simulate checking a server
//     is up by incrementing an 'attempts' counter.
//     Maximum 3 attempts. Print each attempt and "Server is up!" on success,
//     or "Server down after 3 attempts" if all fail.
//     HINT: Use break to exit early on success.
// ============================================================

// Write your code here:


// ============================================================
// Q7: Write a do...while loop that asks: what makes do...while
//     different from while?
//     Write code that demonstrates the difference: a do...while
//     with a condition that starts as false.
// ============================================================

// Write your code here:
// Your answer: do...while is different because ______________________


// ============================================================
// Q8: Write nested for loops that print a multiplication table
//     for numbers 1 through 5.
//     Output should look like:
//     1 x 1 = 1
//     1 x 2 = 2
//     ...
//     5 x 5 = 25
// ============================================================

// Write your code here:


// ============================================================
// Q9: Write a for loop that iterates from 1 to 20 but BREAKS
//     when it finds the first number greater than 5 that is also
//     divisible by 3.
//     Print the number.
// ============================================================

// Write your code here:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// A2 (method 1 — step by 2):
for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}
// A2 (method 2 — condition in body):
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) console.log(i);
}

// A3:
let i = 10;
while (i >= 1) {
  console.log(i);
  i--;
}

// A4:
// 0 times! The condition i > 1 is false immediately (0 > 1 is false),
// so the loop body never executes.

// A5:
// 5 times. It prints 0, 1, 2, 3, 4. The missing condition means
// the loop would run forever if not for the break.

// A6:
let attempts = 0;
let serverUp = false; // simulate: change to true to test success
while (attempts < 3) {
  console.log('Attempt', attempts + 1);
  if (serverUp) {
    console.log('Server is up!');
    break;
  }
  attempts++;
}
if (attempts === 3) {
  console.log('Server down after 3 attempts');
}

// A7:
// do...while ALWAYS executes the body at least once, even if the
// condition starts false.
let x = 10;
do {
  console.log('This runs once!', x);
  x++;
} while (x < 10); // false immediately, but body already ran

// while wouldn't run at all:
let y = 10;
while (y < 10) {
  console.log('This NEVER runs'); // never printed
}

// A8:
for (let row = 1; row <= 5; row++) {
  for (let col = 1; col <= 5; col++) {
    console.log(`${row} x ${col} = ${row * col}`);
  }
}

// A9:
for (let i = 6; i <= 20; i++) {
  if (i % 3 === 0) {
    console.log('Found:', i); // 6
    break;
  }
}
*/
