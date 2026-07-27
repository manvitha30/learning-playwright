// ============================================================
// PRACTICE 03 — Literals & Types (string, number, boolean, null, undefined)
// ============================================================
// Run with: node practice/03_literals_and_types.js

// ============================================================
// Q1: Create variables using literal notation — one for each type:
//     string, number, boolean, null, undefined.
//     Print each with typeof.
// ============================================================

// Write your code here:
let str = "String"
let num = 12
let bool = true
let n = null
let u

console.log(typeof(str))
console.log(typeof(num))
console.log(typeof(bool))
console.log(typeof(n))
console.log(typeof(u))

// ============================================================
// Q2: What's the difference between null and undefined?
//     Write a 2-3 line comment AND a code example showing the difference.
// ============================================================

// Your answer + code:
// null is of type object, undefined is of type undefined, 
// undefined is something where var is set but not assigned a value
// null is explicitly an empty value


// ============================================================
// Q3: Predict the output. Then run and check.
//     typeof null
//     typeof undefined
//     null == undefined
//     null === undefined
// ============================================================

// Your PREDICTION:
// typeof null        → object
// typeof undefined   → undefined
// null == undefined  → true
// null === undefined → false

console.log(typeof null);
console.log(typeof undefined);
console.log(null == undefined);
console.log(null === undefined);


// ============================================================
// Q4: A Playwright test returns an API response. Write code that
//     prints "Missing data" if the response is null or undefined,
//     and "Data received" otherwise. Use a single condition
//     (hint: think about which operator checks both null and undefined).
// ============================================================

// Write your code here:
let apiResponse; // change this to null, undefined, or "data"
if (typeof(apiResponse) == 'null' | typeof(apiResponse) == 'undefined'){
  console.log("Missing Data")
}else{
  console.log('Data receieved')
}


// ============================================================
// Q5: Write a variable called userName and leave it unassigned.
//     Then write another variable called profilePicture set to null.
//     Explain in a comment WHY a developer might use null vs just
//     leaving a variable undefined.
// ============================================================

// Write your code here:
let userName
let profilePicture = null


// ============================================================
// Q6: What does console.log(typeof NaN) print? Write your prediction
//     and explain WHY it's surprising.
// ============================================================

// Your PREDICTION: number
// Your EXPLANATION:

console.log(typeof NaN);


// ============================================================
// Q7: Create three variables:
//     - a string:    "The test passed"
//     - a number:    200
//     - a boolean:   false
//     Print all three with typeof.
// ============================================================

// Write your code here:
let result  = 'The test passed';
let code    = 200;
let success = false;
console.log(typeof result, typeof code, typeof success); 



// ============================================================
// Q8: Predict what typeof [] returns. Then write code that correctly
//     checks whether a value IS an array (not typeof).
// ============================================================

// Your PREDICTION: typeof [] → _________________
// Write code to correctly check if a value is an array:
let a = [1,2,3]
console.log(Array.isArray(a))

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let myString  = 'Hello';
let myNumber  = 42;
let myBool    = false;
let myNull    = null;
let myUndefined;

console.log(typeof myString, typeof myNumber, typeof myBool, typeof myNull, typeof myUndefined);
// "string number boolean object undefined"

// A2:
// undefined = variable declared but not assigned a value (JS does it automatically).
// null      = intentionally empty — a developer explicitly sets it to mean "no value".
let notAssigned;
let explicitlyEmpty = null;
// notAssigned is undefined (JS default)
// explicitlyEmpty is null (we chose it)

// A3:
// typeof null        → "object"   (1995 JS bug, kept for backward compatibility)
// typeof undefined   → "undefined"
// null == undefined  → true       (special == rule: null and undefined only equal each other)
// null === undefined → false      (different types)

// A4:
let apiResponse = undefined;
if (apiResponse == null) {   // == null catches BOTH null and undefined
  console.log('Missing data');
} else {
  console.log('Data received');
}

// A5:
let userName;           // undefined — haven't set it yet, JS default
let profilePicture = null; // null — I explicitly know there's no picture, set intentionally
// Use null when you WANT to communicate "I have considered this and it's intentionally empty."
// undefined is JS saying "you never gave this a value."

// A6:
// typeof NaN → "number"
// Surprising because "Not a Number" IS a number type! NaN is a numeric value
// that represents an unrepresentable math result (like 0/0).

// A7:
let result  = 'The test passed';
let code    = 200;
let success = false;
console.log(typeof result, typeof code, typeof success); // "string number boolean"

// A8:
// typeof [] → "object"  (arrays are objects; typeof can't distinguish them)
let arr = [1, 2, 3];
console.log(Array.isArray(arr)); // true — the correct way to check
*/
