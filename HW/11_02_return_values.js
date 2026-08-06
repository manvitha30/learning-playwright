// ============================================================
// HW 02 — Returning Values from Functions
// ============================================================
// Concept: `return` hands a value back to the caller and exits
// the function immediately. A function with no `return` gives
// back `undefined`. You can return strings, numbers, arrays,
// objects — anything.

// 1. Returning one of several labels (early return)
function getResponseCategory(statusCode) {
    if (statusCode >= 200 && statusCode < 300) {
        return "Success";
    }
    if (statusCode >= 400 && statusCode < 500) {
        return "Client Error";
    }
    if (statusCode >= 500) {
        return "Server Error";
    }
    return "Unknown";
}

console.log(getResponseCategory(200)); // Success
console.log(getResponseCategory(404)); // Client Error
console.log(getResponseCategory(503)); // Server Error
console.log(getResponseCategory(0));   // Unknown

// 2. No return statement → undefined
function logTestName(testName) {
    console.log(`Running: ${testName}`);
}

let result = logTestName("login flow");
console.log(result); // undefined — the function only logged

// 3. Returning an array and an object
function getRetryConfig() {
    return [3, 2, 5]; // [maxRetries, delaySeconds, timeoutSeconds]
}

function getBrowserOptions() {
    return { headless: true, slowMo: 250 };
}

console.log(getRetryConfig());      // [ 3, 2, 5 ]
console.log(getBrowserOptions());   // { headless: true, slowMo: 250 }

// 4. return exits immediately — code after it never runs
function discountPrice(price) {
    return price * 0.8;
    console.log("This line never executes");
}

console.log(discountPrice(100)); // 80
