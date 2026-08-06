// ============================================================
// HW 01 — Spread Operator (...) in Functions
// ============================================================
// Concept: spread unpacks an array's elements into individual
// arguments when calling a function. Rest (...) in the parameter
// list does the reverse — it collects arguments into an array.

// 1. Spread unpacks an array into arguments
function calculateBill(rent, groceries, transport) {
    return rent + groceries + transport;
}

let monthlyCosts = [1200, 350, 180];
console.log(calculateBill(...monthlyCosts)); // 1200 + 350 + 180 = 1730

// Without spread, you would have to index each element
console.log(calculateBill(monthlyCosts[0], monthlyCosts[1], monthlyCosts[2]));

// 2. Rest parameter collects remaining arguments into an array
function listBrowsers(firstBrowser, ...restBrowsers) {
    console.log("Primary:", firstBrowser);
    console.log("Fallbacks:", restBrowsers);
}

listBrowsers("chrome", "firefox", "safari", "edge");
// Primary: chrome
// Fallbacks: [ 'firefox', 'safari', 'edge' ]

// 3. Practical test-automation use: flag any failed status code
function hasFailure(...statusCodes) {
    return statusCodes.some(code => code >= 400);
}

let apiResponses = [200, 201, 404, 500];
console.log(hasFailure(...apiResponses)); // true — 404 and 500 are failures
console.log(hasFailure(200, 201, 204));   // false — all successful

// 4. Spread also works on arrays directly (copy + merge)
let configA = ["headless", "no-sandbox"];
let configB = ["device-scale-factor=2"];
let fullConfig = [...configA, ...configB];
console.log(fullConfig); // [ 'headless', 'no-sandbox', 'device-scale-factor=2' ]
