// ============================================================
// PRACTICE 15 — Arrays (creation, access, add/remove, searching,
//               iteration, map/filter, sort, slice, concat/join,
//               isArray/every/some, copy, destructuring)
// ============================================================
// Run with: node practice/15_arrays.js

// ============================================================
// Q1: Create an array 'browsers' containing "chrome", "firefox",
//     "webkit". Then print:
//     - the first element
//     - the last element using .at(-1)
//     - the length
// ============================================================

// Write your code here:

// ============================================================
// Q2: Given the array below, print the element at index 5, then
//     print the length. Explain what you see.
//     let arr = [10, 20, 30, 40];
// ============================================================

// Write your code here:
// Your explanation: index 5 is __________ because __________

// ============================================================
// Q3: Start with let statuses = ["pass", "fail", "skip"]; and
//     produce this final array:
//     ["blocked", "pass", "fail", "skip", "retry"]
//     using: index assignment, push, unshift
// ============================================================

// Write your code here:

// ============================================================
// Q4: Write a for loop that prints each element of
//     ['chrome', 'firefox', 'safari', 'opera', 'edge'],
//     and when it reaches "opera", also prints
//     "Opera doesn't support Automation Now!".
// ============================================================

// Write your code here:

// ============================================================
// Q5: Using the results array below:
//     let results = ["pass", "fail", "pass", "error", "fail"];
//     - print the index of the first "fail" (indexOf)
//     - print whether "error" is present (includes)
//     - print the index of the LAST "fail" (lastIndexOf)
// ============================================================

// Write your code here:

// ============================================================
// Q6: Given let scores = [45, 82, 91, 60, 73];
//     - Use .map() to create 'grades' of "Pass" (>= 70) / "Fail"
//     - Use .filter() to create 'passing' (scores >= 70)
//     Print both.
// ============================================================

// Write your code here:

// ============================================================
// Q7: Sort these numbers in DESCENDING order using the proper
//     comparator (a, b) => b - a. Print the result.
//     let nums = [10, 1, 21, 2];
//     Explain in a comment why nums.sort() alone would NOT give
//     [21, 10, 2, 1] or [1, 2, 10, 21].
// ============================================================

// Write your code here:
// Your explanation: plain sort() compares as strings because ____

// ============================================================
// Q8: Given let arr = [1, 2, 3, 4, 5];
//     - print arr.slice(1, 3)
//     - print arr.slice(2)
//     - print arr.slice(-2)
//     - show that arr is unchanged after slicing
// ============================================================

// Write your code here:

// ============================================================
// Q9: Combine these two arrays into 'combined' using BOTH
//     .concat() and spread, then join them into a string with
//     " | ".
//     let a = [1, 2]; let b = [3, 4];
// ============================================================

// Write your code here:

// ============================================================
// Q10: Given let tests = ["login", "checkout", "search"];
//      - print each value with its index using forEach
//      - print each value using for...of
// ============================================================

// Write your code here:

// ============================================================
// Q11: Using let scores = [80, 90, 85];
//      - Use .every() to check ALL are >= 70   (expect true)
//      - Use .some() to check any is < 70      (expect false)
//      - Check Array.isArray(scores) and Array.isArray("abc")
//      Print all three results.
// ============================================================

// Write your code here:

// ============================================================
// Q12: Copy this array so that pushing to the copy does NOT
//      change the original. Then mutate the copy and prove the
//      original is unchanged.
//      let original = [1, 2, 3];
//      HINT: use spread [...original] or .slice()
// ============================================================

// Write your code here:

// ============================================================
// Q13: Destructure let nums = [10, 20, 30, 40, 50] into
//      'a', 'b', and 'rest' (which should be [30, 40, 50]),
//      then swap two variables using destructuring.
// ============================================================

// Write your code here:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
const browsers = ["chrome", "firefox", "webkit"];
console.log(browsers[0]);      // chrome
console.log(browsers.at(-1));  // webkit
console.log(browsers.length);  // 3

// A2:
let arr = [10, 20, 30, 40];
console.log(arr[5]);   // undefined
console.log(arr.length); // 4
// index 5 is out of bounds (valid indexes 0-3), so reading it
// gives undefined instead of throwing an error.

// A3:
let statuses = ["pass", "fail", "skip"];
statuses[0] = "blocked";          // ["blocked", "fail", "skip"]
statuses.splice(1, 0, "pass");    // insert "pass" at index 1
statuses.push("retry");           // add to END
console.log(statuses);
// ["blocked", "pass", "fail", "skip", "retry"]

// A4:
let browser = ['chrome', 'firefox', 'safari', 'opera', 'edge'];
for (let i = 0; i < browser.length; i++) {
  console.log(browser[i]);
  if (browser[i] === "opera") {
    console.log("Opera doesn't support Automation Now!");
  }
}

// A5:
let results = ["pass", "fail", "pass", "error", "fail"];
console.log(results.indexOf("fail"));      // 1
console.log(results.includes("error"));    // true
console.log(results.lastIndexOf("fail"));  // 4

// A6:
let scores = [45, 82, 91, 60, 73];
let grades = scores.map(s => s >= 70 ? "Pass" : "Fail");
console.log(grades);   // ["Fail", "Pass", "Pass", "Fail", "Pass"]
let passing = scores.filter(s => s >= 70);
console.log(passing);  // [82, 91, 73]

// A7:
let nums = [10, 1, 21, 2];
nums.sort((a, b) => b - a);
console.log(nums);  // [21, 10, 2, 1]
// plain sort() converts elements to strings first, so 10, 1, 21, 2
// would be sorted as "1", "10", "2", "21" (lexicographic), not numeric.

// A8:
let arr = [1, 2, 3, 4, 5];
console.log(arr.slice(1, 3));  // [2, 3]
console.log(arr.slice(2));     // [3, 4, 5]
console.log(arr.slice(-2));    // [4, 5]
console.log(arr);              // [1, 2, 3, 4, 5]  (unchanged!)

// A9:
let a = [1, 2];
let b = [3, 4];
let combined = a.concat(b);  // [1, 2, 3, 4]
let combined2 = [...a, ...b]; // [1, 2, 3, 4]
console.log(combined);
console.log(combined2);
console.log(["pass", "fail", "skip"].join(" | ")); // "pass | fail | skip"

// A10:
let tests = ["login", "checkout", "search"];
tests.forEach((test, index) => {
  console.log(index + ": " + test);
});
for (let test of tests) {
  console.log(test);
}

// A11:
let scores3 = [80, 90, 85];
console.log(scores3.every(s => s >= 70));  // true
console.log(scores3.some(s => s < 70));    // false
console.log(Array.isArray(scores3));       // true
console.log(Array.isArray("abc"));         // false

// A12:
let original = [1, 2, 3];
let copy = [...original];   // shallow copy
copy.push(99);
console.log(original);  // [1, 2, 3]
console.log(copy);      // [1, 2, 3, 99]

// A13:
let nums2 = [10, 20, 30, 40, 50];
let [a2, b2, ...rest] = nums2;
console.log(a2);    // 10
console.log(b2);    // 20
console.log(rest);  // [30, 40, 50]

let p = 1, q = 2;
[p, q] = [q, p];
console.log(p, q);  // 2 1
*/
