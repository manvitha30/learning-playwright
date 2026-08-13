// ============================================================
// PRACTICE 19 — Objects (create, access, add/update/delete,
//               reference vs value, methods, nested objects)
// ============================================================
// Run with: node practice/19_objects.js

// ============================================================
// Q1: Create an object `user` with name "John", age 30, and
//     email "john@example.com". Then:
//     1. print the whole object
//     2. print name with DOT notation
//     3. print age with BRACKET notation
//     4. add city = "NYC" and update age to 31
//     5. print again
// ============================================================

// Write your code here:

// ============================================================
// Q2: Build a `config` object step by step:
//     1. start empty: {}
//     2. add browser = "Chrome" and timeout = 3000
//     3. UPDATE timeout to 5000
//     4. DELETE browser
//     5. print the final object
//     Add a comment: what does `delete` do to the property?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q3: Reference vs value — predict, then run:
//     let a = { status: "pass" };
//     let b = a;              // b is a COPY of the reference
//     b.status = "fail";
//     console.log(a.status);  // ?
//     Also:
//     let c = { status: "pass" };
//     let d = { status: "pass" };
//     console.log(c === d);   // ? — same content, but are they the SAME object?
//     Explain both results in a comment.
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// Q4: JSON vs JS object — write the SAME data both ways:
//     1. const t_json = { "name": "pramod", "age": 10 };  (quoted keys)
//     2. const t_js   = { name: "pramod", age: 10 };      (bare keys)
//     Print both. Add a comment: when are quoted keys REQUIRED?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q5: Create a `user` object with:
//     - name "Pramod"
//     - a method `printName()` that RETURNS this.name
//     Call the method and print the result.
//     Add a comment: what does `this` refer to inside a method?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q6: Call by value vs call by reference — predict, then run:
//     let a = 10; let b = a; b = 99;
//     console.log(a, b);              // ?
//     let obj1 = { val: 10 }; let obj2 = obj1; obj2.val = 99;
//     console.log(obj1.val);          // ?
//     Which data types are "call by value"? Which are "call by
//     reference"? Explain in a comment.
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// Q7: Build a NESTED test-config object and print values:
//     config = {
//       browser: { name: "chromium", headless: true },
//       env: { baseURL: "https://staging.vwo.com", retries: 2 }
//     }
//     Print: config.browser.name, config.env.baseURL, and
//     config["env"]["retries"] (bracket notation on nested keys).
// ============================================================

// Write your code here:

// ============================================================
// Q8: CHALLENGE — write a `describeUser(user)` function that
//     returns a STRING like:
//     "John (30) lives in NYC"  — using template literals,
//     reading properties with dot AND bracket notation.
//     Handle a missing city gracefully: if user.city is undefined,
//     print "John (30) lives in Unknown".
//     Test it with { name: "John", age: 30, city: "NYC" } and
//     { name: "Siba", age: 25 }.
// ============================================================

// Write your code here:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let user = { name: "John", age: 30, email: "john@example.com" };
console.log(user);              // { name: "John", age: 30, email: ... }
console.log(user.name);         // "John" — dot notation
console.log(user["age"]);       // 30 — bracket notation
user.city = "NYC";              // add a property
user.age = 31;                  // update a property
console.log(user);              // now includes city and age 31

// A2:
let config = {};
config.browser = "Chrome";
config.timeout = 3000;
config.timeout = 5000;          // latest wins — overwrites 3000
delete config.browser;          // removes the property entirely
console.log(config);            // { timeout: 5000 }
// delete removes the key from the object; the object still exists.
// After delete, config.browser is undefined.

// A3:
let a = { status: "pass" };
let b = a;                      // b points at the SAME object as a
b.status = "fail";
console.log(a.status);          // "fail" — a and b are one object
let c = { status: "pass" };
let d = { status: "pass" };
console.log(c === d);           // false — separate objects, so even
                                // identical content !== identity.
// Objects are stored by REFERENCE: b = a copies the pointer, not
// the object. c and d are two different objects with equal content.

// A4:
const t_json = { "name": "pramod", "age": 10 };
const t_js   = { name: "pramod", age: 10 };
console.log(t_json);            // { name: "pramod", age: 10 }
console.log(t_js);              // { name: "pramod", age: 10 }
// Quoted keys are REQUIRED when the key is not a valid identifier,
// e.g. "first-name" or "my key" — otherwise bare keys work.

// A5:
let puser = {
  name: "Pramod",
  printName() {
    return this.name;
  },
};
console.log(puser.printName()); // "Pramod"
// Inside a method, `this` refers to the object the method was
// called on (puser). So this.name reads puser.name.

// A6:
let pa = 10; let pb = pa; pb = 99;
console.log(pa, pb);            // 10 99 — primitives are copied by value
let obj1 = { val: 10 }; let obj2 = obj1; obj2.val = 99;
console.log(obj1.val);          // 99 — objects are copied by reference
// Primitive types (number, string, boolean, null, undefined) are
// call-by-value: b gets its OWN copy. Objects/arrays/functions are
// call-by-reference: obj2 points at the same object as obj1.

// A7:
let config2 = {
  browser: { name: "chromium", headless: true },
  env: { baseURL: "https://staging.vwo.com", retries: 2 },
};
console.log(config2.browser.name);       // "chromium"
console.log(config2.env.baseURL);        // "https://staging.vwo.com"
console.log(config2["env"]["retries"]);  // 2

// A8:
function describeUser(u) {
  const city = u.city !== undefined ? u.city : "Unknown";
  return `${u.name} (${u["age"]}) lives in ${city}`;
}
console.log(describeUser({ name: "John", age: 30, city: "NYC" }));
// "John (30) lives in NYC"
console.log(describeUser({ name: "Siba", age: 25 }));
// "Siba (25) lives in Unknown"
*/
