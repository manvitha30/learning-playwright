// ============================================================
// HW 10 — Arrays
// ============================================================
// Concept: an array is an ordered, zero-indexed list. Covers
// creation, access, adding/removing, searching, iteration, and
// the transforming methods map/filter.

// ---------- 1. Creation ----------
let browsers = ["chrome", "firefox", "webkit"];
let numbers = new Array(1, 2, 3);
let fromList = Array.from("abc"); // ['a', 'b', 'c']
console.log(browsers, numbers, fromList);

// ---------- 2. Access ----------
console.log(browsers[0]);      // "chrome" — zero-indexed
console.log(browsers.at(-1));  // "webkit" — .at() allows negatives
console.log(browsers[-1]);     // undefined — brackets do NOT allow negatives
console.log(browsers.length);  // 3

// ---------- 3. Add / remove ----------
let arr = [1, 2, 3];
arr.push(4);        // add to END      → [1,2,3,4]
arr.unshift(0);     // add to START    → [0,1,2,3,4]
arr.pop();          // remove END      → [0,1,2,3]
arr.shift();        // remove START    → [1,2,3]
console.log(arr);

// splice — remove + insert anywhere (mutates in place)
let statuses = ["pass", "fail", "skip"];
statuses.splice(1, 1, "blocked"); // replace index 1
console.log(statuses); // ["pass", "blocked", "skip"]

// ---------- 4. Searching ----------
let results = ["pass", "fail", "pass", "error"];
console.log(results.indexOf("fail"));      // 1
console.log(results.lastIndexOf("pass"));  // 2
console.log(results.includes("error"));    // true
console.log(results.includes("skip"));     // false

let nums = [10, 25, 30, 45];
console.log(nums.find(n => n > 20));       // 25  — first match
console.log(nums.findIndex(n => n > 20));  // 1   — its index

// ---------- 5. Iteration ----------
let scores = [70, 85, 92];
scores.forEach((s, i) => console.log(`score[${i}] = ${s}`));
for (let s of scores) console.log("for...of:", s);
for (let [i, v] of scores.entries()) console.log("entry:", i, v);

// ---------- 6. map & filter (non-mutating) ----------
let marks = [45, 82, 91, 60, 73];
let grades = marks.map(m => (m >= 70 ? "Pass" : "Fail"));
console.log(grades);  // ["Fail","Pass","Pass","Fail","Pass"]

let passing = marks.filter(m => m >= 70);
console.log(passing); // [82, 91, 73]

// ---------- 7. sort (mutates!) — use a comparator for numbers ----------
let raw = [10, 1, 21, 2];
console.log([...raw].sort());                  // [1, 10, 2, 21] — string sort!
console.log([...raw].sort((a, b) => a - b));   // [1, 2, 10, 21] — ascending
console.log([...raw].sort((a, b) => b - a));   // [21, 10, 2, 1] — descending

// ---------- 8. copy — reference vs shallow copy ----------
let original = [1, 2, 3];
let ref = original;          // same array — mutating ref changes original
ref.push(99);
console.log(original);       // [1, 2, 3, 99]

let copy = [...original];    // shallow copy — independent array
copy.push(42);
console.log(original);       // [1, 2, 3, 99] — untouched
console.log(copy);           // [1, 2, 3, 99, 42]

// ---------- 9. combine + join ----------
let a = [1, 2];
let b = [3, 4];
console.log(a.concat(b));          // [1, 2, 3, 4]
console.log([...a, ...b]);         // [1, 2, 3, 4]
console.log(["p", "f", "s"].join(" | ")); // "p | f | s"
