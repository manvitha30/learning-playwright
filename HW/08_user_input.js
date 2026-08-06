// ============================================================
// HW 08 — User Input
// ============================================================
// Concept: JavaScript input depends on the runtime. Browsers give
// you prompt(); Node.js can use readline, the prompt-sync package,
// or standard input via fs.readFileSync(0, "utf8").

// ============================================================
// Method 1 — readline (built into Node). Best for interactive
// terminal input where the user presses Enter and the program
// continues.
// Run with: node HW/08_user_input.js
// ============================================================

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your name: ", (name) => {
    console.log("Hello,", name);

    rl.question("Enter your age: ", (ageInput) => {
        // readline returns strings — convert with Number() before math
        const age = Number(ageInput);
        if (Number.isNaN(age)) {
            console.log("That is not a number!");
        } else if (age >= 18) {
            console.log("Adult");
        } else {
            console.log("Minor");
        }
        rl.close();
    });
});

// ============================================================
// Method 2 — prompt-sync (third-party package).
// npm install prompt-sync   → then:
// const prompt = require("prompt-sync")();
// const name = prompt("Enter your name: ");
// ============================================================

// ============================================================
// Method 3 — fs.readFileSync(0, "utf8") reads stdin until EOF.
// In a terminal: type your input, press Enter, then Ctrl+D.
// echo "Pramod" | node HW/08_user_input.js   ← pipe input instead
// ============================================================

// ============================================================
// Method 4 — browser prompt() (only works in a browser)
// const answer = prompt("What is your name?");
// ============================================================

// Why this matters for Playwright: browser automation does NOT
// use prompt(). You type into fields with locator.fill(). Node
// input methods are for CLI tools and data-driven test scripts.
