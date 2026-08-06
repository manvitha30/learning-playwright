// ============================================================
// HW 03 — var vs let vs const (Scoping Rules)
// ============================================================
// Concept:
//   var   → function-scoped, allows re-declaration, hoisted as undefined
//   let   → block-scoped, no re-declaration in same scope
//   const → block-scoped like let, PLUS the binding cannot be reassigned

// ---------- var is FUNCTION-scoped ----------
function printHelloVar() {
    console.log("Hello from var demo");
    var a = 20;
    console.log(a); // 20
    if (true) {
        var a = 30;   // SAME variable — var ignores the if-block
        console.log(a); // 30
    }
    console.log(a); // 30 (not 20!) — the if-block did not create a new scope
}
printHelloVar();

// ---------- let is BLOCK-scoped ----------
let b = 20; // global scope
console.log(b); // 20

function printHelloLet() {
    let b = 30;       // local to the function
    console.log(b);   // 30
    if (true) {
        let b = 5;    // a NEW variable, scoped to the if-block
        console.log(b); // 5
    }
    console.log(b); // 30 — the outer let is untouched
}
printHelloLet();
console.log(b); // 20 — global b is untouched

// ---------- var allows re-declaration, let does NOT ----------
var x = 11;
var x = 100;          // legal with var
console.log(x);       // 100

// let y = 10;
// let y = 20;        // SyntaxError: Identifier 'y' has already been declared

// ---------- const cannot be reassigned ----------
const pi = 3.14;
console.log(pi);
// pi = 3.14159;      // TypeError: Assignment to constant variable

const apiUrl = "https://app.vwo.com/#login";
console.log(apiUrl);
// apiUrl = "https://google.com"; // TypeError

// const does NOT freeze the value — an array can still be mutated
const scores = [1, 2, 3];
scores.push(10);      // allowed
console.log(scores);  // [ 1, 2, 3, 10 ]
// scores = [9, 9];   // TypeError — rebinding the name is not allowed
