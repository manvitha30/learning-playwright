// ============================================================
// PRACTICE 17 — Scope & Closures (global vs local, closure,
//               counter pattern, real retry/rate-limit helpers)
// ============================================================
// Run with: node practice/17_scope_and_closures.js

// ============================================================
// Q1: Predict the output, then run to check.
//     let env = "staging";
//     function setupConfig() {
//       let timeout = 3000;
//       console.log(env);      // ?
//       console.log(timeout);  // ?
//     }
//     setupConfig();
//     console.log(env);        // ?
//     // console.log(timeout); // what happens if you uncomment this?
//     Explain each line in a comment.
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// Q2: Predict the output, then run to check.
//     let g_x = 10;
//     function outer() {
//       let x = 10;
//       function inner() {
//         let y = 20;
//         console.log(x);  // ?
//       }
//       inner();
//       // console.log(y); // what happens if you uncomment this?
//     }
//     outer();
//     Which variables can `inner` see? Which can `outer` NOT see?
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// Q3: Write `startBrowser()` that:
//     - declares a local variable `name = "edge"`
//     - defines an inner function `installBrowser()` that logs
//       the name and logs "Failed!" when `fail` is true
//     - RETURNS the inner function
//     Call the returned function and check it still remembers `name`
//     (that's the closure: the inner function keeps its outer scope).
// ============================================================

// Write your code here:

// ============================================================
// Q4: Write a `makeCounter(start)` function that:
//     - keeps a private `count` initialized to `start`
//     - returns an object with `increment()`, `decrement()`, `get()`
//     Call increment 3 times, print get(), decrement once, print again.
//     Explain in a comment why `count` is NOT accessible from outside.
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q5: Write a `maxRetryTracker(max)` closure (a real test helper):
//     - keeps a private `attempts` counter starting at 0
//     - returns `tryAgain(testName)` that increments attempts and
//       returns:
//         "Attempt <n>/<max> for <testName>" while attempts <= max
//         "<testName> exceeded max retries (<max>)" after that
//     Call it 4 times with a max of 3 and print each result.
// ============================================================

// Write your code here:

// ============================================================
// Q6: Write a `makeRateLimiter(limit)` closure:
//     - keeps a private call counter starting at 0
//     - returns `check()` that increments the counter and returns
//       true while calls <= limit, false afterwards
//     Call it 4 times with limit 3 and print each result.
// ============================================================

// Write your code here:

// ============================================================
// Q7: CHALLENGE — write a `createTestEnv(baseEnv)` closure that
//     returns a function `set(key, value)`. Each env object must
//     START from baseEnv but NOT share it with other envs.
//     const envA = createTestEnv({ baseURL: "https://staging.app" });
//     const envB = createTestEnv({ baseURL: "https://staging.app" });
//     envA.set("token", "abc");
//     envB.set("token", "xyz");
//     Print both envs — each should have its OWN token.
//     Tip: start with a fresh object copied from baseEnv.
// ============================================================

// Write your code here:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
// setupConfig() logs "staging" then 3000 — the function can see
// the global `env` and its own local `timeout`.
// After the call, console.log(env) logs "staging" — globals are
// visible everywhere.
// Uncommenting console.log(timeout) throws ReferenceError:
// `timeout` is block/function-scoped and dies when setupConfig ends.

// A2:
// inner() logs 10 — `inner` can see its own `y`, plus `outer`'s `x`,
// plus the global `g_x`. Scope looks OUTWARD, never inward.
// Uncommenting console.log(y) in outer throws ReferenceError —
// `y` is local to inner and invisible to outer.
// So: inner sees y, x, g_x. outer sees x, g_x but NOT y.

// A3:
function startBrowser() {
  let name = "edge";
  function installBrowser() {
    console.log(name);
    let fail = true;
    if (fail) {
      console.log("Failed!");
    }
  }
  return installBrowser;
}
const runTc = startBrowser();
runTc(); // "edge" then "Failed!" — name is remembered via closure

// A4:
function makeCounter(start = 0) {
  let count = start;
  return {
    increment() { count++; },
    decrement() { count--; },
    get() { return count; },
  };
}
let counter = makeCounter(0);
counter.increment();
counter.increment();
counter.increment();
console.log(counter.get()); // 3
counter.decrement();
console.log(counter.get()); // 2
// `count` is trapped inside makeCounter's scope. The returned object
// holds closures over it — the ONLY way to read/change it. That's
// data hiding: `counter.count` would be undefined.

// A5:
function maxRetryTracker(max) {
  let attempts = 0;
  function tryAgain(testName) {
    attempts++;
    if (attempts > max) {
      return `${testName} exceeded max retries (${max})`;
    }
    return `Attempt ${attempts}/${max} for ${testName}`;
  }
  return tryAgain;
}
let runTCRetry = maxRetryTracker(3);
console.log(runTCRetry("Login")); // Attempt 1/3 for Login
console.log(runTCRetry("Login")); // Attempt 2/3 for Login
console.log(runTCRetry("Login")); // Attempt 3/3 for Login
console.log(runTCRetry("Login")); // Login exceeded max retries (3)

// A6:
function makeRateLimiter(limit) {
  let call = 0;
  function check() {
    call++;
    return call <= limit;
  }
  return check;
}
let limiter = makeRateLimiter(3);
console.log(limiter()); // true
console.log(limiter()); // true
console.log(limiter()); // true
console.log(limiter()); // false — 4th call is over the limit

// A7:
function createTestEnv(baseEnv) {
  let env = { ...baseEnv }; // fresh copy — does NOT share with others
  return function set(key, value) {
    env[key] = value;
    return env;
  };
}
const envA = createTestEnv({ baseURL: "https://staging.app" });
const envB = createTestEnv({ baseURL: "https://staging.app" });
envA("token", "abc");
envB("token", "xyz");
console.log(envA()); // { baseURL: ..., token: "abc" }
console.log(envB()); // { baseURL: ..., token: "xyz" } — separate copy
*/
