// ============================================================
// HW 04 — Literals & Number Formats
// ============================================================
// Concept: a literal is a fixed value written directly in code.
// JS has one number type (IEEE 754 double) for everything except
// BigInt, plus several literal formats and two famous quirks:
// typeof null === "object" and NaN !== NaN.

// 1. Literal types
console.log("hello");        // string literal
console.log(42);             // number literal
console.log(true);           // boolean literal
console.log(null);           // null literal

// 2. typeof results
console.log(typeof "hello"); // "string"
console.log(typeof 42);      // "number"
console.log(typeof true);    // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null);    // "object"  ← quirk (1995 bug, kept forever)

// 3. null vs undefined
let notAssigned;              // undefined — JS set it automatically
let intentionallyEmpty = null; // null — developer set it explicitly
console.log(notAssigned);    // undefined
console.log(intentionallyEmpty); // null

// 4. Number literal formats — all are the same number type
let decimal = 42;
let binary  = 0b101010;   // 42
let octal   = 0o52;       // 42
let hex     = 0x2A;       // 42
let exp     = 4.2e1;      // 42
let separators = 4_2;     // 42 (ES2021 numeric separator)
console.log(decimal, binary, octal, hex, exp, separators);

// 5. Special numeric values
console.log(1 / 0);        // Infinity
console.log(0 / 0);        // NaN (Not a Number)
console.log(typeof NaN);   // "number"  ← quirk
console.log(NaN === NaN);  // false  ← quirk, NaN is never equal to itself

// 6. BigInt — for integers beyond Number.MAX_SAFE_INTEGER (2^53 - 1)
let big = 9007199254740993n; // note the trailing n
console.log(big);
console.log(typeof big);   // "bigint"

// 7. Why this matters for tests: response times, IDs, and large
//    numbers need the right literal format — and NaN checks must
//    use Number.isNaN(x), not x === NaN.
