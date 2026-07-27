// ============================================================
// PRACTICE 13 — Mixed Practice (Combines Multiple Concepts)
// ============================================================
// These problems mix concepts from multiple chapters — the way
// you'd actually use them in Playwright tests.
// Run with: node practice/13_mixed_practice.js

// ============================================================
// Q1: FizzBuzz with a twist.
//     Write a for loop from 1 to 20. For each number:
//     - If divisible by 3 → print "Fizz"
//     - If divisible by 5 → print "Buzz"
//     - If divisible by both 3 AND 5 → print "FizzBuzz"
//     - Otherwise → print the number itself.
//     Use if/else, %, and &&.
// ============================================================

// Write your code here:


// ============================================================
// Q2: Write a function getBrowserType(browserName) that:
//     - Uses a SWITCH to group browsers
//     - Returns the engine type
//     - Uses a TERNARY for a one-liner default message
//     - Uses a TEMPLATE LITERAL to format the output
//     Test with: "chrome", "CHROME", "safari", "Opera" (hint: normalize case!)
// ============================================================

// Write your code here:


// ============================================================
// Q3: Test data generator.
//     Write a for loop that generates 5 test user objects like:
//     { username: "user_1", role: "admin" }
//     { username: "user_2", role: "viewer" }
//     ...
//     Users at odd indices should have role "admin",
//     even indices should have role "viewer" (using % and ternary).
//     Push each object into an array and print the array.
// ============================================================

// Write your code here:


// ============================================================
// Q4: API response validator.
//     You get an API response object that might be missing fields:
//     let response = { status: 200, body: { name: null, age: undefined, score: 85 } };
//     Write a loop over the body keys. For each key:
//     - Print "FIELD: <key> | VALUE: <value> | TYPE: <type>"
//     - If the value is null or undefined, print "  → WARNING: missing value"
//     HINT: Use for...in, template literal, ?? for default, == null check.
// ============================================================

// Write your code here:


// ============================================================
// Q5: SLA checker with retry.
//     Simulate 3 API calls (use a for loop as a retry loop).
//     Each call has a response time (array: [1200, 450, 890]).
//     SLA is 1000ms. For each call:
//     - Print "Call X: Yms — Within SLA ✅" or "Call X: Yms — SLA breached ❌"
//     - BREAK early if a call breaches SLA (testing a different scenario: break on first failure).
// ============================================================

// Write your code here:


// ============================================================
// Q6: Environment config resolver.
//     Write code that picks a config value based on priority:
//     1. If override is NOT null/undefined → use override
//     2. Else if environment === "production" → use prodValue
//     3. Else → use default value
//     Use ??, if/else, ternary, or any combination.
//     Test with these scenarios:
//     override=null, env="staging", prodValue=8080, default=3000 → should use 3000
//     override=null, env="production", prodValue=8080, default=3000 → should use 8080
//     override=9090, env="production", prodValue=8080, default=3000 → should use 9090
// ============================================================

// Write your code here:


// ============================================================
// Q7: Write a function that takes a string like "hello world" and:
//     - Uses typeof to check it's a string
//     - Uses a ternary to decide: if it IS a string, reverse it; else return "NOT A STRING"
//     - Prints the original and reversed version using template literals
//     HINT: Reverse by splitting, reversing array, joining.
//     Test with: "hello world", 42, null
// ============================================================

// Write your code here:


// ============================================================
// Q8: Combining everything: Write a mini test-runner.
//     You have an array of test results:
//     let testResults = [
//       { name: "Login",    status: "passed", duration: 450 },
//       { name: "Checkout", status: "failed", duration: 1200 },
//       { name: "Search",   status: "passed", duration: 230 },
//       { name: "Profile",  status: "skipped", duration: 0 },
//     ];
//     Loop through results. For each:
//     - Print a formatted line using template literal
//     - Use a switch on status to print an emoji (✅ passed, ❌ failed, ⏭️ skipped)
//     - Use nested ternary to print duration as:
//       "FAST" (< 500ms), "MEDIUM" (< 1000ms), "SLOW" (>= 1000ms)
//       But if status is "skipped", print "N/A" instead.
//     Expected output for Login:   "✅ Login — passed in 450ms (FAST)"
//     Expected output for Profile: "⏭️ Profile — skipped (N/A)"
// ============================================================

// Write your code here:


// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log('FizzBuzz');
  } else if (i % 3 === 0) {
    console.log('Fizz');
  } else if (i % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(i);
  }
}

// A2:
function getBrowserType(browserName) {
  let normalized = browserName.toLowerCase();
  let engine;
  switch (normalized) {
    case 'chrome':
    case 'edge':
    case 'brave':
      engine = 'Blink (Chromium)';
      break;
    case 'firefox':
      engine = 'Gecko';
      break;
    case 'safari':
      engine = 'WebKit';
      break;
    default:
      engine = 'Unknown';
  }
  let message = engine === 'Unknown'
    ? 'Unknown browser engine'
    : `Browser engine: ${engine}`;
  console.log(message);
}
getBrowserType('CHROME'); // Browser engine: Blink (Chromium)

// A3:
let users = [];
for (let i = 1; i <= 5; i++) {
  let role = i % 2 === 0 ? 'viewer' : 'admin';
  users.push({ username: `user_${i}`, role });
}
console.log(users);

// A4:
let response = { status: 200, body: { name: null, age: undefined, score: 85 } };
for (let key in response.body) {
  let value = response.body[key];
  console.log(`FIELD: ${key} | VALUE: ${value ?? 'N/A'} | TYPE: ${typeof value}`);
  if (value == null) {
    console.log('  → WARNING: missing value');
  }
}

// A5:
let responseTimes = [1200, 450, 890];
let sla = 1000;
for (let i = 0; i < responseTimes.length; i++) {
  let time = responseTimes[i];
  let status = time <= sla ? 'Within SLA ✅' : 'SLA breached ❌';
  console.log(`Call ${i + 1}: ${time}ms — ${status}`);
  if (time > sla) break; // stop on first failure
}

// A6:
function resolveConfig(override, env, prodValue, defaultValue) {
  if (override != null) return override;
  if (env === 'production') return prodValue;
  return defaultValue;
}
console.log(resolveConfig(null, 'staging', 8080, 3000));     // 3000
console.log(resolveConfig(null, 'production', 8080, 3000));  // 8080
console.log(resolveConfig(9090, 'production', 8080, 3000));  // 9090

// A7:
function reverseString(input) {
  if (typeof input !== 'string') return 'NOT A STRING';
  let reversed = input.split('').reverse().join('');
  return reversed;
}
function testReverse(input) {
  let result = reverseString(input);
  let display = typeof input === 'string' ? `"${input}"` : input;
  console.log(`Original: ${display} → Reversed: ${typeof result === 'string' ? `"${result}"` : result}`);
}
testReverse('hello world');
testReverse(42);
testReverse(null);

// A8:
let testResults = [
  { name: 'Login',    status: 'passed',  duration: 450 },
  { name: 'Checkout', status: 'failed',  duration: 1200 },
  { name: 'Search',   status: 'passed',  duration: 230 },
  { name: 'Profile',  status: 'skipped', duration: 0 },
];

for (let test of testResults) {
  let emoji;
  switch (test.status) {
    case 'passed':  emoji = '✅'; break;
    case 'failed':  emoji = '❌'; break;
    case 'skipped': emoji = '⏭️'; break;
    default:        emoji = '❓';
  }

  let speedLabel;
  if (test.status === 'skipped') {
    speedLabel = 'N/A';
  } else {
    speedLabel = test.duration < 500 ? 'FAST' :
                 test.duration < 1000 ? 'MEDIUM' : 'SLOW';
  }

  let durationPart = test.status === 'skipped'
    ? '(N/A)'
    : `in ${test.duration}ms (${speedLabel})`;

  console.log(`${emoji} ${test.name} — ${test.status} ${durationPart}`);
}
*/
