// ============================================================
// HW 06 — Statements & Conditionals (if / else if / else)
// ============================================================
// Concept: `if` runs a block only when its condition is truthy.
// An `else if` ladder tests conditions top-down; the first match
// wins. Blocks can nest. Use `if` for logic and side effects,
// ternary for picking a value.

// 1. Basic if / else
let age = 27;
if (age > 18) {
    console.log("You can enter the site");
} else {
    console.log("Access denied");
}

// 2. else if ladder — ORDER MATTERS (test >= 90 before >= 80)
let score = 78;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}
// Output: "Grade: C"

// 3. Nested if — inner check only runs when the outer passes
let userAge = 27;
if (userAge > 18) {
    console.log("Adult — welcome");
    if (userAge >= 21) {
        console.log("Can purchase");
    } else {
        console.log("Too young to purchase");
    }
} else {
    console.log("Minor — blocked");
}

// 4. Test-automation example: decide which environment to hit
let environment = "staging";
if (environment === "prod") {
    console.log("Hitting https://app.vwo.com");
} else if (environment === "staging") {
    console.log("Hitting https://staging.vwo.com");
} else {
    console.log("Unknown environment, aborting");
}

// 5. Truthy / falsy — a value's "truthiness" decides the branch
if ("hello") console.log("non-empty string is truthy");
if (0) console.log("never runs — 0 is falsy");
if (undefined) console.log("never runs — undefined is falsy");
if (null) console.log("never runs — null is falsy");
if (NaN) console.log("never runs — NaN is falsy");

// 6. if vs ternary — same decision, two tools
let isCI = true;
// ternary (value):
console.log(isCI ? "headless" : "headed");
// if (logic with side effects):
if (isCI) {
    console.log("Running in CI mode");
}
