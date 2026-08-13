// ============================================================
// PRACTICE 23 — Async/Await (async functions, await, try/catch,
//               rewriting .then() chains)
// ============================================================
// Run with: node practice/23_async_await.js

// ============================================================
// Q1: Write an async function `getToken()` that returns the
//     string "token-abc". Call it and print the result with
//     .then(). Add a comment: what does an async function
//     ALWAYS return?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q2: Compare — given a promise chain:
//     getToken().then(function (token) {
//       return getUser(token);
//     }).then(function (user) {
//       console.log(user);
//     });
//     Rewrite it as an async/await function `run()` that does
//     the SAME thing: let token = await getToken();
//     let user = await getUser(token);
//     (Define getToken and getUser as small promise-returning
//     functions so it runs.)
// ============================================================

// Write your code here:

// ============================================================
// Q3: Write an async function `getData()` that:
//     - awaits a promise which REJECTS with "API 500 Error"
//     - wraps the await in try/catch and prints the error
//     Add a comment: what happens if you DON'T catch a rejected
//     promise inside an async function?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q4: CHALLENGE — rewrite this .then() login flow as
//     async/await. Define openBrowser(), goToLogin(),
//     enterCredentials(), clickLogin() as promise-returning
//     functions, then write async runLoginFlow() that awaits
//     each step and logs it.
//     openBrowser().then(...).then(...)... — flat vs chained.
// ============================================================

// Write your code here:

// ============================================================
// Q5: Error handling — write an async function `fetchUser(id)`
//     that simulates: if id === 1, resolve { name: "Pramod" };
//     otherwise reject "User not found". In an async caller,
//     try/catch both outcomes and print.
// ============================================================

// Write your code here:

// ============================================================
// Q6: Predict — is this valid, and what does it print?
//     async function test() {
//       return "done";
//     }
//     console.log(test());
//     Then fix the call so it prints "done" (hint: .then or await).
// ============================================================

// Your PREDICTION:
// console.log(test()) prints: __________
// Your FIX:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
async function getToken() {
  return "token-abc";
}
getToken().then(function (token) {
  console.log(token); // token-abc
});
// An async function ALWAYS returns a Promise — even if you just
// return a plain string, it gets wrapped in a resolved Promise.

// A2:
function getToken() {
  return Promise.resolve("token-abc");
}
function getUser(token) {
  return Promise.resolve({ name: "Pramod", token: token });
}
async function run() {
  let token = await getToken();
  let user = await getUser(token);
  console.log(user); // { name: "Pramod", token: "token-abc" }
}
run();

// A3:
async function getData() {
  try {
    await new Promise(function (resolve, reject) {
      reject("API 500 Error");
    });
  } catch (error) {
    console.log("Caught:", error); // Caught: API 500 Error
  }
}
getData();
// If you DON'T catch a rejected promise inside an async function,
// the rejection propagates and becomes an unhandled promise
// rejection (Node logs a warning / crashes in strict environments).

// A4:
function openBrowser() {
  return Promise.resolve("Browser opened!");
}
function goToLogin() {
  return Promise.resolve("Login page loaded");
}
function enterCredentials() {
  return Promise.resolve("Credentials entered");
}
function clickLogin() {
  return Promise.resolve("Logged in successfully");
}
async function runLoginFlow() {
  let msg1 = await openBrowser();
  console.log("Step 1:", msg1);
  let msg2 = await goToLogin();
  console.log("Step 2:", msg2);
  let msg3 = await enterCredentials();
  console.log("Step 3:", msg3);
  let msg4 = await clickLogin();
  console.log("Step 4:", msg4);
}
runLoginFlow();
// async/await is FLAT — no nesting like .then() chains. Each await
// pauses until that promise settles, so the steps run in order.

// A5:
function fetchUser(id) {
  return new Promise(function (resolve, reject) {
    if (id === 1) {
      resolve({ name: "Pramod" });
    } else {
      reject("User not found");
    }
  });
}
async function loadUser(id) {
  try {
    let user = await fetchUser(id);
    console.log("User:", user.name);
  } catch (error) {
    console.log("Error:", error);
  }
}
loadUser(1); // User: Pramod
loadUser(99);// Error: User not found

// A6:
async function test() {
  return "done";
}
console.log(test()); // Promise { 'done' } — NOT "done"!
// test() returns a Promise, so logging it directly shows the
// Promise object, not the value.
test().then(function (value) {
  console.log(value); // done  ← the FIX: consume with .then()
});
// Or: (async () => { console.log(await test()); })();
*/
