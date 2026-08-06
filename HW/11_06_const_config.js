// ============================================================
// HW 06 — const for Configuration Values
// ============================================================
// Concept: const is the right tool for values that must never
// change at runtime — API base URLs, retry counts, thresholds.
// Attempting to reassign a const throws a TypeError, which
// catches accidental overwrites early.

// ---------- fixed configuration values ----------
const score = 100;
// score = score + 10;      // TypeError: Assignment to constant variable

const pi = 3.14;
const prodApiUrl = "https://app.vwo.com/#login";
const qaApiUrl = "https://qa.vwo.com/#login";
console.log(prodApiUrl);
console.log(qaApiUrl);

// ---------- a mutable let for values that DO change ----------
let currentEnvironment = "qa";
console.log(currentEnvironment);
currentEnvironment = "prod"; // let allows reassignment
console.log(currentEnvironment);

// ---------- const with objects: contents can change ----------
const browserConfig = { headless: true, viewport: "1280x720" };
browserConfig.headless = false; // allowed — mutating a property
console.log(browserConfig);

// ---------- const with arrays: contents can change ----------
const retryIntervals = [1, 2, 4];
retryIntervals.push(8); // allowed
console.log(retryIntervals); // [ 1, 2, 4, 8 ]
