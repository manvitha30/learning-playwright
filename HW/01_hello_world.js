// ============================================================
// HW 01 — Hello World (console.log basics)
// ============================================================
// Concept: the smallest JS program — printing to the console.
// Run with: node HW/01_hello_world.js

// 1. A single string
console.log("Hello World!");

// 2. Multiple comma-separated arguments (space-separated output)
console.log("Hello", "World", 2026);

// 3. Different data types all print fine
console.log(42);           // number
console.log(true);         // boolean
console.log([1, 2, 3]);    // array
console.log({ name: "QA" }); // object

// 4. Concatenation vs separate arguments
console.log("Result: " + 200);      // "Result: 200" (string concat)
console.log("Result:", 200);        // "Result: 200" (comma = space-separated)

// 5. console.log returns undefined — it prints but returns nothing
let output = console.log("side effect only");
console.log("console.log returns:", output); // undefined

// Why this matters for Playwright: console.log is how you debug
// test runs. Any value you want to inspect, you print it.
