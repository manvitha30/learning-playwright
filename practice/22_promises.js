// ============================================================
// PRACTICE 22 — Promises (create, resolve/reject, .then/.catch/
//               .finally, chaining, Promise.all / allSettled / race)
// ============================================================
// Run with: node practice/22_promises.js

// ============================================================
// Q1: Create a Promise `order` that:
//     - resolves with "Pizza is delivered!" when foodReady is true
//     - rejects with "Order cancelled" otherwise
//     Test BOTH paths (set foodReady to true, then false).
//     Print the promise, and also attach .then() and .catch().
// ============================================================

// Write your code here:

// ============================================================
// Q2: Create an `apiCall` promise that RESOLVES with
//     { status: 200, body: "User Data" }. In .then(), print the
//     whole response, response.status, and response.body.
//     Add a comment: when does .then() run?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q3: Create an `apiCall` promise that REJECTS with "500 Error".
//     Attach .then() (logs "Data is success!!") and .catch()
//     (logs the error). Add a comment: does .then() run?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q4: Write a promise that RESOLVES with { status: 200 }, and
//     chain .then() → .catch() → .finally(). The finally block
//     should log "I will be executed anyhow!!".
//     Add a comment: WHEN does .finally() run, regardless of
//     resolve or reject?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q5: Rewrite the login flow with PROMISE CHAINING. Write four
//     functions that each return a Promise: openBrowser(),
//     goToLogin(), enterCredentials(), clickLogin(). Each resolves
//     with a message. Chain them with .then() and log each step,
//     then add .catch() and .finally().
// ============================================================

// Write your code here:

// ============================================================
// Q6: Predict the output of this chain, then run to verify:
//     Promise.resolve(1)
//       .then(function (val) {
//         console.log(val);
//         return val + 1;
//       })
//       .then(function (val) {
//         console.log(val);
//         return val + 1;
//       })
//       .then(function (val) {
//         console.log(val);
//       });
// ============================================================

// Your PREDICTION: _______

// ============================================================
// Q7: Promise.all — create three promises:
//     checkAuth → resolves "Auth Ok"
//     checkDB   → resolves "DB OK"
//     checkCache→ resolves "Cache OK"
//     Use Promise.all([...]).then() to print all results.
//     Then make ONE of them reject and explain what happens
//     to the whole .then().
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q8: Promise.allSettled vs Promise.all:
//     Use allSettled with [resolve "Test A Passed!",
//     reject "Test B failed", resolve "Test C passed"] and print
//     each result's status and value/reason. Add a comment:
//     what is the KEY difference vs Promise.all?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q9: CHALLENGE — Promise.race: create two promises, one that
//     resolves "Fast 100ms" after 100ms and one that resolves
//     "Slow 500ms" after 500ms. Use Promise.race() to log the
//     winner. Add a comment: what does race actually return?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let foodReady = true;
let order = new Promise(function (resolve, reject) {
  if (foodReady) {
    resolve("Pizza is delivered!");
  } else {
    reject("Order cancelled");
  }
});
console.log(order); // Promise { 'Pizza is delivered!' }
order.then(console.log).catch(console.log);

// A2:
let apiCall = new Promise(function (resolve) {
  resolve({ status: 200, body: "User Data" });
});
apiCall.then(function (response) {
  console.log(response);        // { status: 200, body: "User Data" }
  console.log(response.status); // 200
  console.log(response.body);   // User Data
});
// .then() runs ONLY when the promise resolves successfully.

// A3:
let apiCall3 = new Promise(function (resolve, reject) {
  reject("500 Error");
});
apiCall3
  .then(function (data) {
    console.log("Data is success!!");
  })
  .catch(function (error) {
    console.log(error); // 500 Error
  });
// .then() is SKIPPED because the promise rejected — only .catch()
// runs. .then() only fires on resolve.

// A4:
let apiCall4 = new Promise(function (resolve) {
  resolve({ status: 200 });
});
apiCall4
  .then(function (data) {
    console.log(data);
  })
  .catch(function (error) {
    console.log(error);
  })
  .finally(function () {
    console.log("I will be executed anyhow!!");
  });
// .finally() ALWAYS runs — whether the promise resolved or rejected.
// It's for cleanup (closing browser, DB, etc.) and receives no value.

// A5:
function openBrowser() {
  return new Promise(function (resolve) {
    resolve("Browser has been opened!");
  });
}
function goToLogin() {
  return new Promise(function (resolve) {
    resolve("Login page loaded");
  });
}
function enterCredentials() {
  return new Promise(function (resolve) {
    resolve("Credentials entered");
  });
}
function clickLogin() {
  return new Promise(function (resolve) {
    resolve("Logged in successfully");
  });
}
openBrowser()
  .then(function (msg) {
    console.log("Step 1", msg);
    return goToLogin();
  })
  .then(function (msg) {
    console.log("Step 2 :", msg);
    return enterCredentials();
  })
  .then(function (msg) {
    console.log("Step 3 :", msg);
    return clickLogin();
  })
  .then(function (msg) {
    console.log("Step 4 :", msg);
  })
  .catch(function (error) {
    console.log("Error:", error);
  })
  .finally(function () {
    console.log("Done execution!");
  });

// A6:
// 1  → .then #1 logs val=1, returns 2
// 2  → .then #2 logs val=2, returns 3
// 3  → .then #3 logs val=3
// Each .then receives the RETURN value of the previous one.

// A7:
let checkAuth = Promise.resolve("Auth Ok");
let checkDB = Promise.resolve("DB OK");
let checkCache = Promise.resolve("Cache OK");
Promise.all([checkAuth, checkDB, checkCache]).then(function (results) {
  console.log("All checks:", results);
});
// If ANY promise rejects, the ENTIRE Promise.all rejects and .then()
// is skipped — .catch() runs with the first rejection instead.
// (Demo: Promise.all([Promise.resolve("OK"), Promise.reject("DB DOWN")])
//   → .catch logs "Failed: DB DOWN")

// A8:
Promise.allSettled([
  Promise.resolve("Test A Passed!"),
  Promise.reject("Test B failed"),
  Promise.resolve("Test C passed"),
]).then(function (results) {
  results.forEach(function (r, i) {
    console.log("Test " + (i + 1) + ":", r.status, "-", r.value || r.reason);
  });
});
// KEY DIFFERENCE: allSettled NEVER rejects — it waits for EVERY
// promise and reports each one's status (fulfilled/rejected).
// Promise.all fails fast on the first rejection and loses the rest.

// A9:
let fastServer = new Promise(function (resolve) {
  setTimeout(function () { resolve("Fast 100ms"); }, 100);
});
let slowServer = new Promise(function (resolve) {
  setTimeout(function () { resolve("Slow 500ms"); }, 500);
});
Promise.race([fastServer, slowServer]).then(function (winner) {
  console.log("Winner:", winner); // Fast 100ms — first to settle wins
});
// Promise.race resolves/rejects with the result of whichever promise
// settles FIRST (resolve OR reject) — not necessarily the fastest
// successful one.
*/
