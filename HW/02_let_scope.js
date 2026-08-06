// ============================================================
// HW 02 — let & Scope (block vs function scope)
// ============================================================
// Concept: `let` is block-scoped — visible only inside the {}
// where it is declared. `var` is function-scoped — it leaks out
// of blocks. `const` is block-scoped like `let` but cannot be
// reassigned.

// 1. let is block-scoped
{
    let insideBlock = "only here";
    console.log(insideBlock); // works
}
// console.log(insideBlock); // ReferenceError — not visible outside

// 2. var is function-scoped, NOT block-scoped
{
    var leaksOut = "I escape the block";
}
console.log(leaksOut); // "I escape the block" — var ignores the block

// 3. let inside a loop stays contained
for (let i = 0; i < 3; i++) {
    console.log("loop", i); // 0, 1, 2
}
// console.log(i); // ReferenceError — i is gone after the loop

// 4. var inside a loop leaks
for (var j = 0; j < 3; j++) {
    console.log("j", j);
}
console.log("after loop, j =", j); // 3 — j leaked out!

// 5. Function declarations are hoisted — callable before the line
sayHi(); // works even though defined below

function sayHi() {
    console.log("Hello from hoisted function");
}

// 6. let cannot be redeclared in the same scope
// let x = 10;
// let x = 20; // SyntaxError: Identifier 'x' has already been declared

// 7. A quick var vs let mental model
//   var  → function-scoped, leaks from blocks, hoisted as undefined
//   let  → block-scoped, contained, TDZ until the declaration line
//   const→ block-scoped + cannot be reassigned
