// ============================================================
// PRACTICE 11 — Switch Statements
// ============================================================
// Run with: node practice/11_switch_statements.js

// ============================================================
// Q1: Write a switch statement that takes a browser name and prints
//     the rendering engine it uses.
//     "Chrome" | "Edge" | "Brave" → "Blink (Chromium)"
//     "Firefox"                     → "Gecko"
//     "Safari"                      → "WebKit"
//     Anything else                 → "Unknown browser"
//     HINT: Group Chrome/Edge/Brave cases together.
//     Test with: "Chrome", "Firefox", "Safari", "IE"
// ============================================================

// Write your code here:


// ============================================================
// Q2: Predict what happens when you remove ALL break statements
//     from your switch. Write your prediction, then test with
//     browser = "Firefox".
// ============================================================

// Your PREDICTION: __________________________________________


// ============================================================
// Q3: Write a switch statement that maps HTTP status codes to a message:
//     200 → "OK"
//     201 → "Created"
//     301 → "Moved Permanently"
//     400 → "Bad Request"
//     401 → "Unauthorized"
//     403 → "Forbidden"
//     404 → "Not Found"
//     500 → "Internal Server Error"
//     default → "Unknown status"
//     Test with: 200, 404, 500, 999
// ============================================================

// Write your code here:


// ============================================================
// Q4: Does switch use === or == for comparison?
//     Write code to test: switch on the number 0, with a case '0'.
//     Does it match?
// ============================================================

// Your answer: switch uses ________
// Write code to test:


// ============================================================
// Q5: What happens when two case labels have the same value?
//     (e.g., case 1: and case 1: in the same switch)
//     Can you predict the error?
// ============================================================

// Your PREDICTION: __________________________________________


// ============================================================
// Q6: Use a switch(true) pattern to map a testScore to a grade
//     using RANGES (not exact values).
//     >= 95 → "A+"
//     >= 90 → "A"
//     >= 80 → "B"
//     >= 70 → "C"
//     >= 60 → "D"
//     < 60  → "F"
//     Test with: 96, 85, 55.
// ============================================================

// Write your code here:


// ============================================================
// Q7: Write a switch that handles a Playwright browser launch type.
//     There are three modes: "headless", "headed", "mobile".
//     Each case should use a block { } to declare a let variable
//     with a message. Print the message inside the block.
//     Why is the { } block needed?
// ============================================================

// Write your code here:
// Your answer: The { } block is needed because __________________


// ============================================================
// Q8: Rewrite the following if/else chain as a switch statement:
//     let day = "Monday";
//     if (day === "Saturday" || day === "Sunday") {
//       console.log("Weekend");
//     } else if (day === "Wednesday") {
//       console.log("Hump day");
//     } else {
//       console.log("Weekday");
//     }
// ============================================================

// Write your code here:


// ============================================================
// Q9: Fix the bug: This switch should print "B" for score 85,
//     but it prints nothing. What's wrong?
//     let score = 85;
//     switch (score) {
//       case 90:
//         console.log('A');
//       case 80:
//         console.log('B');
//       case 70:
//         console.log('C');
//       default:
//         console.log('F');
//     }
// ============================================================

// Your EXPLANATION + FIX:


// ============================================================
// Q10: In your own words, when would you use a switch over
//      an if/else ladder? Write a 2-3 line comment.
// ============================================================

// Your answer:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let browser = 'Firefox';
switch (browser) {
  case 'Chrome':
  case 'Edge':
  case 'Brave':
    console.log('Blink (Chromium)');
    break;
  case 'Firefox':
    console.log('Gecko');
    break;
  case 'Safari':
    console.log('WebKit');
    break;
  default:
    console.log('Unknown browser');
}

// A2:
// Without break, execution FALLS THROUGH — every case below the match
// will also execute, including default. "Firefox" would print:
// Gecko, WebKit, Unknown browser

// A3:
let statusCode = 404;
switch (statusCode) {
  case 200: console.log('OK'); break;
  case 201: console.log('Created'); break;
  case 301: console.log('Moved Permanently'); break;
  case 400: console.log('Bad Request'); break;
  case 401: console.log('Unauthorized'); break;
  case 403: console.log('Forbidden'); break;
  case 404: console.log('Not Found'); break;
  case 500: console.log('Internal Server Error'); break;
  default:  console.log('Unknown status');
}

// A4:
// switch uses STRICT EQUALITY (===), NOT loose (==).
// 0 does NOT match '0'.
switch (0) {
  case '0': console.log('Matched'); break;
  default:  console.log('No match'); // this runs
}

// A5:
// Duplicate case values cause a SyntaxError: "Duplicate case '1'."

// A6:
let testScore = 85;
switch (true) {
  case testScore >= 95: console.log('A+'); break;
  case testScore >= 90: console.log('A'); break;
  case testScore >= 80: console.log('B'); break;
  case testScore >= 70: console.log('C'); break;
  case testScore >= 60: console.log('D'); break;
  default:              console.log('F');
}

// A7:
// The { } block is needed because let has block scope in switch cases.
// Without the block, multiple case labels share scope and cause
// "Identifier has already been declared" errors.
let mode = 'headless';
switch (mode) {
  case 'headless': {
    let msg = 'Running in headless mode';
    console.log(msg);
    break;
  }
  case 'headed': {
    let msg = 'Running in headed mode';
    console.log(msg);
    break;
  }
}

// A8:
let day = 'Monday';
switch (day) {
  case 'Saturday':
  case 'Sunday':
    console.log('Weekend');
    break;
  case 'Wednesday':
    console.log('Hump day');
    break;
  default:
    console.log('Weekday');
}

// A9:
// Missing break statements! 85 doesn't match case 90 or 80, so nothing runs.
// Use switch(true) for range matching, or add break + reorder.
// Fixed:
let score2 = 85;
switch (true) {
  case score2 >= 90: console.log('A'); break;
  case score2 >= 80: console.log('B'); break;
  case score2 >= 70: console.log('C'); break;
  default:           console.log('F');
}

// A10:
// Use switch when:
// 1. You're comparing one value against many possible exact values.
// 2. You can group cases (like Chrome/Edge/Brave → same handler).
// 3. You want the code to read as a lookup table.
// Use if/else when you need range checks, complex conditions, or logic in branches.
*/
