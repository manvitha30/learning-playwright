// ============================================================
// PRACTICE 20 — Multi-dimensional Arrays (2D grids, traversal,
//               nested loops, patterns with * )
// ============================================================
// Run with: node practice/20_multi_dim_arrays.js

// ============================================================
// Q1: Create a 3x3 matrix and print the corner values:
//     let grid = [ [10,20,30], [40,50,60], [70,80,90] ];
//     1. grid[0][0]    — what does this give?
//     2. the TOP-RIGHT value  (row 0, col 2)
//     3. the BOTTOM-LEFT value (row 2, col 0)
//     4. the BOTTOM-RIGHT value using .length (no hardcoding 2)
//     Print all four with console.log.
// ============================================================

// Write your code here:

// ============================================================
// Q2: Update & dimensions — using the same grid:
//     1. change grid[0][0] to 99, then print the grid
//     2. print grid.length (rows) and grid[0].length (columns)
//     3. update grid[2][1] to 42 and print grid[2][1]
//     Add a comment: how many rows and columns does it have?
// ============================================================

// Write your code here:
// Your comments:

// ============================================================
// Q3: Traverse — print EVERY cell of this test matrix with
//     nested for loops (use grid[i][j]):
//     let testMatrix = [
//       ["login", "pass", 200],
//       ["checkout", "fail", 404],
//       ["search", "pass", 180]
//     ];
//     Print it as a clean table, one row per line.
// ============================================================

// Write your code here:

// ============================================================
// Q4: Row sums — given:
//     let scores = [
//       [85, 90, 78],   // student 0
//       [60, 45, 70],   // student 1
//       [95, 88, 92]    // student 2
//     ];
//     1. use map + reduce to get [253, 175, 275]
//     2. ALSO sum each row with a plain nested loop and print the
//        same result
//     Print both results and confirm they match.
// ============================================================

// Write your code here:

// ============================================================
// Q5: Search a 2D array — print only the FAILED results:
//     let suiteResults = [
//       ["login-pass", "register-pass", "logout-pass"],  // Auth
//       ["search-pass", "filter-fail", "sort-pass"],     // Search
//       ["checkout-fail", "payment-fail", "confirm-pass"]// Payment
//     ];
//     Use nested loops and .includes("fail") to filter.
// ============================================================

// Write your code here:

// ============================================================
// Q6: Pattern 1 — RIGHT triangle (n = 4):
//     *
//     * *
//     * * *
//     * * * *
//     Use process.stdout.write("*") for stars and console.log("")
//     for the newline.
// ============================================================

// Write your code here:

// ============================================================
// Q7: Pattern 2 — LEFT (inverted) triangle (n = 5):
//     * * * * *
//     * * * *
//     * * *
//     * *
//     *
//     Print 5 lines with spaces or just stars decreasing each row.
// ============================================================

// Write your code here:

// ============================================================
// Q8: Pattern 3 — PYRAMID (n = 3):
//       *
//      * * *
//     * * * * *
//     Row i (1-based): (n - i) leading spaces, then (2*i - 1) stars.
// ============================================================

// Write your code here:

// ============================================================
// Q9: CHALLENGE — a 2D "test run" grid with mixed types:
//     let runs = [
//       ["Login", "pass", 1.2],
//       ["Checkout", "fail", 0.4],
//       ["Search", "pass", 0.8],
//       ["Logout", "pass", 0.3]
//     ];
//     Print ONLY the rows whose status is "fail", formatted as:
//     "Checkout failed in 0.4s"
// ============================================================

// Write your code here:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let grid = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90],
];
console.log(grid[0][0]);   // 10 — row 0, col 0 (top-left)
console.log(grid[0][2]);   // 30 — top-right
console.log(grid[2][0]);   // 70 — bottom-left
console.log(grid[grid.length - 1][grid[0].length - 1]); // 90
                           // bottom-right via .length — no hardcoding

// A2:
grid[0][0] = 99;
console.log(grid);         // 99 in top-left now
console.log(grid.length);  // 3 — rows
console.log(grid[0].length);// 3 — columns
grid[2][1] = 42;
console.log(grid[2][1]);   // 42
// It's a 3x3 grid: 3 rows, 3 columns.

// A3:
let testMatrix = [
  ["login", "pass", 200],
  ["checkout", "fail", 404],
  ["search", "pass", 180],
];
for (let i = 0; i < testMatrix.length; i++) {
  let row = "";
  for (let j = 0; j < testMatrix[i].length; j++) {
    row += testMatrix[i][j] + " ";
  }
  console.log(row);
}
// login pass 200
// checkout fail 404
// search pass 180

// A4:
let scores = [
  [85, 90, 78],
  [60, 45, 70],
  [95, 88, 92],
];
let rowSums = scores.map((row) => row.reduce((a, b) => a + b));
console.log(rowSums);      // [253, 175, 275]
let loopSums = [];
for (let i = 0; i < scores.length; i++) {
  let sum = 0;
  for (let j = 0; j < scores[i].length; j++) {
    sum += scores[i][j];
  }
  loopSums.push(sum);
}
console.log(loopSums);     // [253, 175, 275] — same result

// A5:
let suiteResults = [
  ["login-pass", "register-pass", "logout-pass"],
  ["search-pass", "filter-fail", "sort-pass"],
  ["checkout-fail", "payment-fail", "confirm-pass"],
];
for (let i = 0; i < suiteResults.length; i++) {
  for (let j = 0; j < suiteResults[i].length; j++) {
    if (suiteResults[i][j].includes("fail")) {
      console.log(suiteResults[i][j]);
    }
  }
}
// filter-fail
// checkout-fail
// payment-fail

// A6:
let n6 = 4;
for (let i = 0; i < n6; i++) {
  for (let j = 0; j <= i; j++) {
    process.stdout.write("*");
  }
  console.log("");
}
// *
// **
// ***
// ****

// A7:
let n7 = 5;
for (let i = n7; i >= 1; i--) {
  for (let j = 1; j <= i; j++) {
    process.stdout.write("*");
  }
  console.log("");
}
// *****
// ****
// ***
// **
// *

// A8:
let n8 = 3;
for (let i = 1; i <= n8; i++) {
  let row = "";
  for (let j = 1; j <= n8 - i; j++) {
    row += " ";
  }
  for (let j = 1; j <= 2 * i - 1; j++) {
    row += "*";
  }
  console.log(row);
}
//   *
//  ***
// *****

// A9:
let runs = [
  ["Login", "pass", 1.2],
  ["Checkout", "fail", 0.4],
  ["Search", "pass", 0.8],
  ["Logout", "pass", 0.3],
];
for (let i = 0; i < runs.length; i++) {
  if (runs[i][1] === "fail") {
    console.log(`${runs[i][0]} failed in ${runs[i][2]}s`);
  }
}
// Checkout failed in 0.4s
*/
