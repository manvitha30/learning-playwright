// ============================================================
// HW 04 — Hoisting: var and Function Declarations
// ============================================================
// Concept: during the compilation phase, the JS engine moves
// declarations (not assignments) to the top of their scope.
// This is a mental model, not something that physically moves
// your code.

// ---------- var is hoisted as `undefined` ----------
console.log(greeting);   // undefined (declaration hoisted, value not)
var greeting = "Hello!";
console.log(greeting);   // "Hello!"

// Behind the scenes, the engine sees:
//   var greeting;          // hoisted, initialized to undefined
//   console.log(greeting); // undefined
//   greeting = "Hello!";   // assignment stays where it was
//   console.log(greeting); // "Hello!"

// ---------- function declarations are hoisted whole ----------
greet("Pramod"); // works — the whole function is hoisted

function greet(name) {
    console.log("Hello, " + name);
}

// ---------- hoisting inside a function body ----------
function getUserStatus() {
    // var statusCode;  <-- hoisted to the top of the function
    console.log(statusCode);   // undefined, not an error
    var statusCode = "Active";
    console.log(statusCode);   // "Active"
}
getUserStatus();

// ---------- assignment stays in place ----------
// Only the declaration moves; the value assignment remains
// exactly where you wrote it.
