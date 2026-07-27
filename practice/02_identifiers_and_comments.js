// ============================================================
// PRACTICE 02 — Identifiers & Comments
// ============================================================
// Each Q asks about valid/invalid identifiers or comment patterns.
// Run with: node practice/02_identifiers_and_comments.js

// ============================================================
// Q1: Which of these are VALID identifiers? Comment out the invalid ones
//     so the file runs without SyntaxError.
//       userName   ✅
//       _hidden    ✅
//       $price     ✅
//       1stPlace   ❌
//       my-name    ❌
//       class      ❌
//       café       ✅
//       user name  ❌
// ============================================================

// Write your code here — uncomment and fix:
// let userName =
// let _hidden = 
// let $price = 
// let 1stPlace = 
// let my-name = 
// let class = 
// let café = 
// let user name = 


// ============================================================
// Q2: Name a variable using camelCase, one using snake_case,
//     and one using PascalCase. Write a comment next to each
//     saying when you'd use that style.
// ============================================================

// Write your code here:
let camelCase = "camelCase"
let PascalCase ='PascalCase'
let snake_case = 'snake_case'

// ============================================================
// Q3: Write a JSDoc-style comment block for a function that calculates
//     the total price including tax. Don't write the function body —
//     just the comment block.
// ============================================================

// Write your code here:


// ============================================================
// Q4: What does the following line print? Write your prediction first.
//     Explain WHY in a comment.
//
//     console.log(café); // before declaring
//     let café = 'coffee';
// ============================================================

// Your PREDICTION: reference error
// Your EXPLANATION: let throws error unlike var which give undefined

// console.log(café);
// let café = 'coffee';


// ============================================================
// Q5: Write a variable declaration using SCREAMING_SNAKE_CASE.
//     What kind of values should use this convention?
// ============================================================

// Write your code here:
let SCREAMING_SNAKE_CASE = 'values which should not be touched / constants like pi'


// ============================================================
// Q6: The code below uses Hungarian Notation. Rewrite it using
//     modern camelCase conventions.
//     let strName = 'Pramod';
//     let nCount = 42;
//     let bActive = true;
// ============================================================

// Write your code here:
//     let Name = 'Pramod';
//     let Count = 42;
//     let Active = true;

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let userName   = '✅ valid — starts with letter';
let _hidden    = '✅ valid — starts with _';
let $price     = '✅ valid — starts with $';
// let 1stPlace   = '❌ invalid — cannot start with a digit';
// let my-name     = '❌ invalid — hyphen is minus operator';
// let class       = '❌ invalid — reserved keyword';
let café       = '✅ valid — Unicode letter is allowed';
// let user name   = '❌ invalid — spaces not allowed';

// A2:
let userName    = 'Pramod';   // camelCase — variables and functions
let user_name   = 'Pramod';   // snake_case — some codebases, rarely in JS
let UserProfile = 'Pramod';   // PascalCase — classes and constructors

// A3:
/**
 * Calculates total price including tax.
 * @param {number} price - The base price.
 * @param {number} taxRate - Tax rate (e.g., 0.08 for 8%).
 * @returns {number} Total price including tax.
 */

// A4: ReferenceError: Cannot access 'café' before initialization.
//     let is hoisted but stays in the Temporal Dead Zone (TDZ) until the declaration line.
//     Unlike var (which gives undefined), accessing a let before its declaration throws.

/*
// A5:
const MAX_RETRY_COUNT = 3;   // SCREAMING_SNAKE_CASE — used for constants
const API_BASE_URL   = 'https://api.example.com';
// Convention: constants that are set once and never change throughout the program.

// A6:
let name   = 'Pramod';  // was strName
let count  = 42;        // was nCount
let active = true;      // was bActive
// Hungarian Notation is legacy — modern JS uses camelCase without type prefixes.
*/
