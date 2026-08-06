// ============================================================
// HW 09 — Loops (for, while, do...while, nested, break)
// ============================================================
// Concept: loops repeat a block while a condition stays true.
// for → fixed count known up front; while → condition-driven;
// do...while → always runs at least once; break → exits early.

// ---------- 1. for loop — fixed number of iterations ----------
for (let i = 0; i < 5; i++) {
    console.log("for:", i); // 0 1 2 3 4
}

// loop backwards
for (let i = 5; i >= 1; i--) {
    console.log("backwards:", i); // 5 4 3 2 1
}

// step by 2
for (let i = 0; i <= 10; i += 2) {
    console.log("even:", i); // 0 2 4 6 8 10
}

// ---------- 2. while loop — condition-driven ----------
let attempts = 0;
while (attempts < 3) {
    console.log("attempt", attempts + 1);
    attempts++;
}

// retry pattern — keep trying until success or limit
let tries = 0;
let serverUp = false; // flip to true to see the break fire
while (tries < 5) {
    tries++;
    console.log("Checking server... attempt", tries);
    if (serverUp) {
        console.log("Server is up!");
        break; // exit the loop early
    }
}
if (!serverUp) {
    console.log("Gave up after", tries, "attempts");
}

// ---------- 3. do...while — body runs BEFORE the check ----------
let value = 10;
do {
    console.log("do-while ran once:", value); // runs even though 10 < 10 is false
    value++;
} while (value < 10);

// compare: a plain while would NOT run at all here
let other = 10;
while (other < 10) {
    console.log("while: never runs");
}

// ---------- 4. nested loops ----------
for (let row = 1; row <= 3; row++) {
    for (let col = 1; col <= 3; col++) {
        console.log(`(${row},${col})`);
    }
}
// prints (1,1) (1,2) (1,3) (2,1) ... (3,3)

// ---------- 5. looping over an array ----------
let browsers = ["chrome", "firefox", "webkit"];
for (let i = 0; i < browsers.length; i++) {
    console.log("browser:", browsers[i]);
}
for (let browser of browsers) {
    console.log("for...of:", browser);
}
