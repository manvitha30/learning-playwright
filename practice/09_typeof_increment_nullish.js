// ============================================================
// PRACTICE 09 — typeof, Increment/Decrement, Nullish Coalescing
// ============================================================
// Run with: node practice/09_typeof_increment_nullish.js

// ============================================================
// Q1: Print typeof for each: "hello", 42, true, undefined, null, [],
//     function(){}, 100n. Write your predictions first.
// ============================================================

// Your PREDICTION:
// typeof "hello"      → string
// typeof 42           → number
// typeof true         → boolean
// typeof undefined    → undefined
// typeof null         → object
// typeof []           → object
// typeof function(){} → function
// typeof 100n         → bigint

// Write your code here:
list = ["hello", 42, true, undefined, null, [], function(){}, 100n]
list.forEach(element => {
  console.log(typeof(element))
}); 
// ============================================================
// Q2: Predict the output of each console.log. Then run and verify.
    let a = 5;
    console.log(a++);  // prints 5
    console.log(a);    // prints 6

    let b = 5;
    console.log(++b);  // prints 6
    console.log(b);    // prints 6
// ============================================================

// Your PREDICTION:
// a++  → 5
// a    → 6
// ++b  → 6
// b    → 6


// ============================================================
// Q3: What's the value of x and y after these lines?
    // let x = 10;
    // let y = x++;
//     Write your prediction, then verify.
// ============================================================

// Your PREDICTION: x = 11, y = 10

// Write your code here:
let x = 10;
let y = x++;
console.log(x, y)

// ============================================================
// Q4: Write a for loop that counts from 1 to 5 using ++i (pre-increment).
//     Write another that counts from 1 to 5 using i++ (post-increment).
//     Do they produce different output? Why or why not?
// ============================================================

// Write your code here:
// Your answer: They produce same output because the order of increment does not effect the for loop as the variable updation only happens after the iteration
let i 
for (i=1;i<=5; ++i){
  console.log(i)
}
for (i=1;i<=5; i++){
  console.log(i)
}


// ============================================================
// Q5: Predict what ?? does differently from ||. Then write code:
//     Test with these values: null, undefined, 0, "", false.
//     Print the result of value ?? "default" and value || "default"
//     for EACH value.
// ============================================================

// Write your code here:
let values =[null, undefined, 0, "", false]
values.forEach( i => {
  console.log( i ?? "default", i || "default")
})


// ============================================================
// Q6: You're reading a config value from an API that might return
//     null when the value is not set. Write code that uses ?? to
//     fall back to a default of 10.
//     Test with: undefined, null, 0, 5
// ============================================================

// Write your code here:
let testValues = [undefined, null, 0, 5]
testValues.forEach(i => {
  console.log( i ?? "10")
})

// ============================================================
// Q7: What's wrong with this code? Explain.
//     let result = value ?? 10 || 20;
// ============================================================

// Your EXPLANATION:
// ?? cannot be mixed with && or || in the same expression without brackets () segregating them.

// ============================================================
// Q8: Write a function formatTestStatus(testCount) that uses a
//     template literal and ?? to print:
//     "Executing X tests" if testCount is a number
//     "Executing 0 tests" if testCount is null or undefined
// ============================================================

// Write your code here:

function formatTestStatus(testCount){
 let count = testCount ?? 0
 console.log(`Executing ${count} tests`)
}
formatTestStatus(null)
formatTestStatus(5)



// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
// "string" "number" "boolean" "undefined" "object" "object" "function" "bigint"
console.log(typeof "hello");       // "string"
console.log(typeof 42);            // "number"
console.log(typeof true);          // "boolean"
console.log(typeof undefined);     // "undefined"
console.log(typeof null);          // "object"  ← the famous quirk
console.log(typeof []);            // "object"  ← use Array.isArray() instead
console.log(typeof function(){});  // "function"
console.log(typeof 100n);          // "bigint"

// A2:
let a = 5;
console.log(a++); // 5  (post-increment: returns OLD value, then increments)
console.log(a);   // 6
let b = 5;
console.log(++b); // 6  (pre-increment: increments first, returns NEW value)
console.log(b);   // 6

// A3:
let x = 10;
let y = x++;
// x = 11, y = 10
// Post-increment: y gets x's value BEFORE the bump (10), then x becomes 11.

// A4:
// They produce IDENTICAL output in a for loop because the update section
// runs AFTER each iteration body. The return value of the increment is
// unused in a for loop — only the side effect (variable change) matters.
for (let i = 1; i <= 5; ++i) console.log(i); // 1 2 3 4 5
for (let i = 1; i <= 5; i++) console.log(i); // 1 2 3 4 5

// A5:
// ?? only triggers on null/undefined; || triggers on ALL falsy values.
let values = [null, undefined, 0, '', false];
for (let v of values) {
  console.log(`${String(v).padEnd(12)} ?? "default" =>`, v ?? 'default');
  console.log(`${String(v).padEnd(12)} || "default" =>`, v || 'default');
}
// null         ?? "default" => default   || "default" => default
// undefined    ?? "default" => default   || "default" => default
// 0            ?? "default" => 0         || "default" => default ← DIFFERENT
// ""           ?? "default" => ""        || "default" => default ← DIFFERENT
// false        ?? "default" => false     || "default" => default ← DIFFERENT
// KEY: 0, "", false are falsy but NOT null/undefined → ?? keeps them, || replaces.

// A6:
function getConfig(configValue) {
  let value = configValue ?? 10;
  console.log('Config value:', value);
}
getConfig(undefined); // 10
getConfig(null);      // 10
getConfig(0);         // 0
getConfig(5);         // 5

// A7:
// ?? cannot be mixed with && or || in the same expression without parentheses.
// This throws SyntaxError.
// Fix: let result = (value ?? 10) || 20;

// A8:
function formatTestStatus(testCount) {
  let count = testCount ?? 0;
  console.log(`Executing ${count} tests`);
}
formatTestStatus(5);    // Executing 5 tests
formatTestStatus(null); // Executing 0 tests
*/
