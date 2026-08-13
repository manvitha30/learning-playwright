// ============================================================
// PRACTICE 21 — Callbacks (passing functions, sync vs async,
//               callback hell, error-first callbacks)
// ============================================================
// Run with: node practice/21_callbacks.js

// ============================================================
// Q1: Write a function `placeOrder(item, callback)` that logs
//     "Order Placed...." then calls the callback.
//     Call it THREE ways:
//     1. with a named function `print`
//     2. with an anonymous function
//     3. with an arrow function
//     Each callback should log a different message.
// ============================================================

// Write your code here:

// ============================================================
// Q2: Predict the ORDER of console output, then run to check.
//     console.log("Test 1: started");
//     setTimeout(function () {
//       console.log("Test 2: API response received!");
//     }, 5000);
//     console.log("Test 3: Moving to next test");
//     Explain WHY in a comment (sync vs async).
// ============================================================

// Your PREDICTION:
// 1: __________
// 2: __________
// 3: __________
// Your EXPLANATION:

// ============================================================
// Q3: Which of these is synchronous, and which is async?
//     // (a)
//     ["PASS","FAIL"].forEach(function(result, index){
//       console.log("Test " + index + " -> " + result);
//     });
//     console.log("All done");
//     // (b)
//     setTimeout(function(){ console.log("later"); }, 1000);
//     console.log("All done");
//     Write the output of each in a comment, then run to verify.
// ============================================================

// Your PREDICTION:
// (a) output: __________  →  which is sync/async?
// (b) output: __________  →  which is sync/async?

// ============================================================
// Q4: Write a function `calculate(a, b, operation)` that RETURNS
//     operation(a, b). Call it with an anonymous function that
//     adds, and another that multiplies. Print both results.
// ============================================================

// Write your code here:

// ============================================================
// Q5: CHALLENGE — build a mini E2E login flow using callbacks:
//     Write functions openBrowser(cb), goToLogin(cb),
//     enterCredentials(cb), clickLogin(cb). Each logs its step
//     (e.g. "Step 1 - browser starting...") then calls cb().
//     Chain them in nested callbacks and log "Test is Complete!"
//     at the end. This nesting is called ______________.
// ============================================================

// Write your code here:
// This nesting is called: __________

// ============================================================
// Q6: Error-first callbacks — write a `loginUser(email, password,
//     callback)` function. Simulate success when the password is
//     "secret" (call callback(null, { id: 1 })), otherwise call
//     callback("Invalid credentials", null).
//     Handle both cases in the callback and print the result.
// ============================================================

// Write your code here:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
function placeOrder(item, callback) {
  console.log("Order Placed....");
  callback();
}
function print() {
  console.log("Normal Fn - Done with the order");
}
placeOrder("Burger", print);
placeOrder("Burger", function () {
  console.log("Order is ready!, pick it up!");
});
placeOrder("Burger", () => {
  console.log("Arrow Fn, I am also a function without name!");
});

// A2:
// Output order: Test 1, Test 3, Test 2.
// setTimeout schedules the callback to run AFTER ~5000ms, so the
// code does NOT wait — it prints Test 3 immediately. Only when the
// timer fires does Test 2 print. The callback is ASYNC; the rest is
// synchronous.

// A3:
// (a) forEach is SYNCHRONOUS — it finishes all iterations, then
//     "All done" prints LAST.
//     Test 0 -> PASS
//     Test 1 -> FAIL
//     All done
// (b) setTimeout is ASYNC — "All done" prints FIRST, then "later"
//     when the timer fires.
//     All done
//     later

// A4:
function calculate(a, b, operation) {
  return operation(a, b);
}
let sum = calculate(10, 5, function (x, y) { return x + y; });
let product = calculate(10, 5, function (x, y) { return x * y; });
console.log(sum);    // 15
console.log(product);// 50

// A5:
function openBrowser(cb) {
  console.log("opening the browser");
  setTimeout(function () {
    console.log("Step 1 - browser starting...");
    cb();
  }, 500);
}
function goToLoginPage(cb) {
  setTimeout(function () {
    console.log("Step 2: Login page loaded");
    cb();
  }, 500);
}
function enterCredentials(cb) {
  setTimeout(function () {
    console.log("Step 3: Credentials entered");
    cb();
  }, 500);
}
function clickLogin(cb) {
  setTimeout(function () {
    console.log("Step 4: Login button clicked");
    cb();
  }, 500);
}
openBrowser(function () {
  goToLoginPage(function () {
    enterCredentials(function () {
      clickLogin(function () {
        console.log("Test is Complete!");
      });
    });
  });
});
// This nesting is called CALLBACK HELL.

// A6:
function loginUser(email, password, callback) {
  if (password === "secret") {
    callback(null, { id: 1 });
  } else {
    callback("Invalid credentials", null);
  }
}
loginUser("pramod@example.com", "secret", function (loginError, user) {
  if (loginError) {
    console.log("Login failed:", loginError);
    return;
  }
  console.log("User logged in:", user.id);
});
loginUser("pramod@example.com", "wrong", function (loginError, user) {
  if (loginError) {
    console.log("Login failed:", loginError);
    return;
  }
  console.log("User logged in:", user.id);
});
*/
