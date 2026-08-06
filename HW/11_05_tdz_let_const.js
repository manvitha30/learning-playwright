// ============================================================
// HW 05 — let/const and the Temporal Dead Zone (TDZ)
// ============================================================
// Concept: `let` and `const` ARE hoisted to their scope, but
// unlike `var` they start in the Temporal Dead Zone — they exist
// but are NOT initialized. Accessing them before the declaration
// line throws a ReferenceError.

// ---------- let in the TDZ ----------
// console.log(username); // ReferenceError: Cannot access 'username'
//                        // before initialization
let username = "Dutta";
console.log(username); // "Dutta"

// ---------- const in the TDZ ----------
// console.log(MAX_RETRIES); // ReferenceError (TDZ)
const MAX_RETRIES = 3;
console.log(MAX_RETRIES); // 3

// ---------- TDZ inside a block ----------
{
    // a exists (hoisted) but is uninitialized → TDZ
    // console.log(a); // ReferenceError
    let a = 10;
    console.log(a); // 10 — after the declaration line, a is usable
}

// ---------- how shadowing can trigger the TDZ ----------
let userName = "Pramod"; // global

if (true) {
    // The block declares its OWN `userName` with let.
    // From the block's point of view, the global is shadowed,
    // and the local `userName` is in the TDZ here.
    // console.log(userName); // ReferenceError (TDZ!)
    let userName = "Temp";
    console.log(userName); // "Temp"
}
console.log(userName); // "Pramod" — global untouched

// ---------- summary table (as comments) ----------
// declaration   hoisted?   initial value     access before line
// var           yes        undefined         undefined (no error)
// let           yes        TDZ (uninit)      ReferenceError
// const         yes        TDZ (uninit)      ReferenceError
