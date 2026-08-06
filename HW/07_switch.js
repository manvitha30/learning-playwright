// ============================================================
// HW 07 — Switch Statements
// ============================================================
// Concept: `switch` compares one expression against multiple
// `case` values using STRICT equality. `break` stops execution
// after a match; without it, execution falls through into the
// next case. `default` runs when nothing matches.

// 1. Basic switch with break
let responseCode = 404;

switch (responseCode) {
    case 200:
        console.log("200 OK");
        break;
    case 404:
        console.log("404 Not Found");
        break;
    case 500:
        console.log("500 Internal Server Error");
        break;
    default:
        console.log("Unhandled status code");
}
// Output: "404 Not Found"

// 2. default runs when no case matches
let fruit = "mango";
switch (fruit) {
    case "apple":
        console.log("It's an apple");
        break;
    case "banana":
        console.log("It's a banana");
        break;
    default:
        console.log("Unknown fruit");
}
// Output: "Unknown fruit"

// 3. Deliberate fall-through — no break, execution continues
let browser = "safari";
switch (browser) {
    case "firefox":
    case "safari":
    case "webkit":
        console.log("WebKit-based browser");
        break;
    case "chrome":
    case "edge":
        console.log("Chromium-based browser");
        break;
    default:
        console.log("Unknown browser");
}
// Output: "WebKit-based browser"

// 4. switch uses STRICT equality — types must match
let value = "200"; // string, not number
switch (value) {
    case 200: // number 200
        console.log("matched number");
        break;
    case "200": // string "200"
        console.log("matched string");
        break;
    default:
        console.log("no match");
}
// Output: "matched string" — 200 !== "200"

// 5. switch (true) — range matching with boolean conditions
let score = 85;
switch (true) {
    case score >= 90:
        console.log("Grade A");
        break;
    case score >= 80:
        console.log("Grade B");
        break;
    case score >= 70:
        console.log("Grade C");
        break;
    default:
        console.log("Grade D or below");
}
// Output: "Grade B"

// 6. When switch beats if/else: many fixed values to compare
//    against one variable — status codes, browser names, env names.
