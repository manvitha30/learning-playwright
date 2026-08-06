// ============================================================
// HW 03 — Identifiers & Naming Rules
// ============================================================
// Concept: identifiers are the names you give variables and
// functions. Rules are enforced by the parser BEFORE code runs.

// 1. Legal identifier characters
//    - letters (a-z, A-Z)
//    - digits (0-9), but NOT as the first character
//    - underscore _
//    - dollar sign $
//    - Unicode letters (é, 变量)

let validName = "starts with a letter";
let _private = "starts with underscore";
let $jquery = "starts with dollar";
let café = "Unicode letter é";
let 变量 = "Chinese characters";
console.log(validName, _private, $jquery, café, 变量);

// 2. Illegal identifiers — these throw SyntaxError
// let 1stPlace = "no";       // cannot start with a digit
// let first-name = "no";     // hyphen is not allowed
// let class = "no";          // reserved keyword

// 3. Reserved keywords cannot be used as identifiers
//    (if, else, for, while, let, const, class, function, ...)

// 4. Case sensitivity — these are THREE different variables
let userName = "Pramod";
let UserName = "Dutta";
let USERNAME = "QA";
console.log(userName, UserName, USERNAME);

// 5. Naming conventions
//    - camelCase  → variables & functions:  getUserName
//    - PascalCase → classes:                LoginPage
//    - UPPER_SNAKE → constants:             MAX_RETRIES
//    - lowercase  → packages/folders

// 6. Comments
//    - // single-line
//    - /* block */
//    - /** JSDoc */ — tooling reads this to document functions

/**
 * JSDoc-style comment for documenting a function.
 * @param {string} name - the user's name
 * @returns {string} a greeting
 */
function greet(name) {
    return `Hello, ${name}`;
}
console.log(greet("Pramod"));
