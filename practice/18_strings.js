// ============================================================
// PRACTICE 18 — Strings (quotes, templates, access, searching,
//               extraction, transform, split/join, conversion)
// ============================================================
// Run with: node practice/18_strings.js

// ============================================================
// Q1: Build a report string using a TEMPLATE LITERAL with a
//     variable and an expression inlined, e.g.:
//     test = "Login"; duration = 320;
//     Output:
//       Test: Login
//       Status: Pass
//       Duration: 320ms
//     (use backticks and a multiline string)
// ============================================================

// Write your code here:

// ============================================================
// Q2: Given `let str = "Hello, World!"`, print:
//     1. its length
//     2. the first character (index 0)
//     3. the 8th character (index 7)
//     4. the LAST character using .at(-1)
//     Write a comment: why does `.at(-1)` give the last char?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q3: URL checks — given
//     let url = "https://staging.vwo.com/api/login?retry=true";
//     print:
//     1. does it include "staging"?  (includes)
//     2. does it start with "https"? (startsWith)
//     3. does it end with "true"?    (endsWith)
//     4. the index of the FIRST "a" and the LAST "a" (indexOf
//        / lastIndexOf), and indexOf("nothere")
// ============================================================

// Write your code here:

// ============================================================
// Q4: Given `let str = "Login_Test_Pass_001";`, extract:
//     1. "Login"  via slice(0, 5)
//     2. "Pass"   via slice(11) — what indexes does it cover?
//     3. "001"    via slice(-3) — why do negative indexes work?
//     4. "Test"   via substring(6, 10)
//     Print all four. Add comments explaining each.
// ============================================================

// Write your code here:
// Your comments:

// ============================================================
// Q5: Given `let msg = "Test: FAIL. Retry: FAIL.";`, print:
//     1. replace("FAIL", "PASS") — how many are replaced?
//     2. replaceAll("FAIL", "PASS") — how many now?
//     3. the original msg — did it change? why?
//     Add comments explaining each result.
// ============================================================

// Write your code here:
// Your comments:

// ============================================================
// Q6: Given `let str = "  Hello, World!  ";`, print:
//     1. toUpperCase()
//     2. toLowerCase()
//     3. trim() — show it with quotes so the whitespace is visible
//     Add a comment: what does trim() do and what does it NOT do?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q7: Split & Join:
//     1. "pass,fail,skip".split(",")  — what array do you get?
//     2. "hello".split("")            — what array do you get?
//     3. Join ["2024", "03", "07"] with "-" to make a date string.
//     Print all three.
// ============================================================

// Write your code here:

// ============================================================
// Q8: Conversion:
//     1. (200).toString() and true.toString()
//     2. Number("42"), parseInt("42px"), parseFloat("3.14rem")
//     3. String([1, 2]) and String(true)
//     Print each and add a comment: what does parseInt("42px")
//     return and what happens to the "px"?
// ============================================================

// Write your code here:
// Your explanation:

// ============================================================
// Q9: Immutability — predict, then run:
//     let str = "hello";
//     str[0] = "H";
//     console.log(str);          // ?
//     let upper = str.toUpperCase();
//     console.log(str);          // ?
//     console.log(upper);        // ?
//     Explain: why didn't str change, and why does toUpperCase
//     return a NEW string?
// ============================================================

// Your PREDICTION + EXPLANATION:

// ============================================================
// ANSWERS
// ============================================================

/*
// A1:
let test = "Login";
let duration = 320;
let report = `
  Test: ${test}
  Status: Pass
  Duration: ${duration}ms
`;
console.log(report);

// A2:
let str = "Hello, World!";
console.log(str.length);   // 13
console.log(str[0]);       // "H"
console.log(str[7]);       // "W"
console.log(str.at(-1));   // "!" — negative indexes count from the end:
                           // -1 is the last char, -2 the second-to-last…

// A3:
let url = "https://staging.vwo.com/api/login?retry=true";
console.log(url.includes("staging"));   // true
console.log(url.startsWith("https"));   // true
console.log(url.endsWith("true"));      // true
console.log(url.indexOf("a"));          // first "a"
console.log(url.lastIndexOf("a"));      // last "a"
console.log(url.indexOf("nothere"));    // -1 — not found

// A4:
let lstr = "Login_Test_Pass_001";
console.log(lstr.slice(0, 5));  // "Login" — slice end is EXCLUSIVE (0..4)
console.log(lstr.slice(11));    // "Pass_001" — from index 11 to the end
console.log(lstr.slice(-3));    // "001" — last 3 chars
console.log(lstr.substring(6, 10)); // "Test" — substring(6,10) = 6..9
// Negative indexes count back from the end: -3 is the 3rd char
// from the end. substring doesn't accept negatives (treats as 0).

// A5:
let msg = "Test: FAIL. Retry: FAIL.";
console.log(msg.replace("FAIL", "PASS"));
// "Test: PASS. Retry: FAIL." — replace() swaps the FIRST match only
console.log(msg.replaceAll("FAIL", "PASS"));
// "Test: PASS. Retry: PASS." — replaceAll() swaps every match
console.log(msg);
// Original unchanged — strings are IMMUTABLE; replace returns a new
// string instead of mutating.

// A6:
let wstr = "  Hello, World!  ";
console.log(wstr.toUpperCase()); // "  HELLO, WORLD!  "
console.log(wstr.toLowerCase()); // "  hello, world!  "
console.log(JSON.stringify(wstr.trim())); // "Hello, World!" — quotes
// trim() removes whitespace from BOTH ends only — it does NOT touch
// spaces inside the string.

// A7:
console.log("pass,fail,skip".split(",")); // ["pass","fail","skip"]
console.log("hello".split(""));           // ["h","e","l","l","o"]
let parts = ["2024", "03", "07"];
console.log(parts.join("-"));             // "2024-03-07"

// A8:
console.log((200).toString());     // "200"
console.log(true.toString());      // "true"
console.log(Number("42"));         // 42
console.log(parseInt("42px"));     // 42 — parses digits, stops at "px"
console.log(parseFloat("3.14rem"));// 3.14 — same idea, keeps decimals
console.log(String([1, 2]));       // "1,2"
console.log(String(true));         // "true"
// parseInt reads as many digits as possible, then ignores the rest
// ("px"), returning the integer. parseFloat does the same for floats.

// A9:
// str stays "hello" — strings are immutable, so str[0] = "H" is
// silently ignored. toUpperCase() returns a brand-new string, so
// `upper` is "HELLO" while `str` remains "hello".
let s9 = "hello";
s9[0] = "H";
console.log(s9);   // "hello" (no change)
let upper = s9.toUpperCase();
console.log(s9);   // "hello"
console.log(upper);// "HELLO"
*/
