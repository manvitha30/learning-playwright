// ============================================================
// HW 05 — Operators
// ============================================================
// Concept: operators act on values — assignment (=, +=),
// arithmetic (+ - * / % **), comparison (== === != !== > <),
// logical (&& || !), ternary (? :), and nullish (??).

// ---------- 1. Assignment ----------
let x = 10;
x += 5;   // 15
x -= 3;   // 12
x *= 2;   // 24
x /= 4;   // 6
x %= 4;   // 2
console.log("after assignments:", x); // 2

// ---------- 2. Arithmetic ----------
console.log(7 + 3);   // 10
console.log(7 - 3);   // 4
console.log(7 * 3);   // 21
console.log(7 / 2);   // 3.5 (true division, not integer division)
console.log(7 % 2);   // 1   (remainder)
console.log(2 ** 10); // 1024 (exponent)

// even/odd check
console.log(24 % 2 === 0); // true → even
console.log(7 % 2 === 1);  // true → odd

// ---------- 3. Comparison: strict vs loose ----------
console.log(5 == "5");    // true  — == coerces "5" to number 5
console.log(5 === "5");   // false — === checks value AND type
console.log("" == 0);     // true  ← coercion trap
console.log(null >= 0);   // true  ← another trap
console.log(null == 0);   // false — relational and equality differ

// golden rule: use === by default, == only for x == null

// ---------- 4. Logical operators ----------
let a = true, b = false;
console.log(a && b);  // false — AND: both needed
console.log(a || b);  // true  — OR: one is enough
console.log(!a);      // false — NOT: flips it

// ---------- 5. Ternary (conditional) operator ----------
let score = 85;
let result = score >= 70 ? "Pass" : "Fail";
console.log(result); // "Pass"

// nested ternary — first match wins, order matters
let statusCode = 404;
let category =
    statusCode < 300 ? "Success" :
    statusCode < 400 ? "Redirect" :
    statusCode < 500 ? "Client Error" : "Server Error";
console.log(category); // "Client Error"

// ---------- 6. Increment / decrement ----------
let n = 10;
console.log(n++); // 10 — post: returns OLD value, then increments
console.log(n);   // 11
console.log(++n); // 12 — pre: increments, then returns NEW value

// ---------- 7. Nullish coalescing ?? ----------
let missing = null;
console.log(missing ?? "fallback"); // "fallback" — null triggers it
let zero = 0;
console.log(zero ?? "fallback");    // 0 — ?? only fires on null/undefined
console.log(zero || "fallback");    // "fallback" — || fires on ANY falsy
