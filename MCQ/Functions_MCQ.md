Q1. [Easy] What is the output?
function greet(name) {
  console.log("Hello, " + name);
}
greet("Pramod");
A) Hello, Pramod
B) undefined
C) "Hello, Pramod"
D) Hello

Answer: A — the function logs, and console.log prints "Hello, Pramod". The quotes around the string are not printed.

---

Q2. [Easy] What is the output?
function greet() {
  console.log("Hi");
}
let output = greet();
console.log(output);
A) Hi, Hi
B) Hi, undefined
C) undefined, undefined
D) Hi

Answer: B — the first line logs "Hi" inside the function. greet() has no return statement, so its value is undefined, which the second console.log prints.

---

Q3. [Medium] What is the output?
function getResult(score) {
  return score >= 70 ? "pass" : "fail";
}
console.log(getResult(85));
console.log(getResult(45));
A) "pass" "fail"
B) pass fail
C) fail pass
D) undefined undefined

Answer: B — the ternary returns "pass" for 85 and "fail" for 45. console.log prints the string values without the quotes.

---

Q4. [Medium] What is the output?
function sum(a, b) {
  return a + b;
}
console.log(sum(4, 5));
console.log(sum("4", 5));
A) 9, 9
B) 45, 45
C) 9, "45"
D) 9, 45

Answer: D — sum(4, 5) adds numbers → 9. sum("4", 5) concatenates because one operand is a string → "45", printed without quotes.

---

Q5. [Medium] What is the output?
const greet1 = function (name) {
  return `Hello, ${name}`;
};
console.log(greet1("Bob"));
A) Hello, Bob
B) function (name) { ... }
C) undefined
D) SyntaxError

Answer: A — greet1 is a function expression (anonymous function assigned to a const). Calling it returns the template literal "Hello, Bob".

---

Q6. [Medium] What is the output?
const doubleMe = (a) => a * 2;
console.log(doubleMe(10));
A) 10
B) 20
C) undefined
D) a * 2

Answer: B — the arrow function has an implicit return: with no braces, the expression a * 2 is returned automatically.

---

Q7. [Medium] What is the output?
const getResult = (score) => {
  if (score > 70) return "Pass";
  return "fail";
};
console.log(getResult(78));
console.log(getResult(43));
A) Pass fail
B) fail Pass
C) Pass Pass
D) undefined undefined

Answer: A — the braces make it a block body, which requires explicit returns. 78 > 70 → "Pass"; 43 → "fail".

---

Q8. [Hard] What is the output?
const isSuccess = (status) => status >= 200 && status < 300;
console.log(isSuccess(204));
console.log(isSuccess(300));
A) true true
B) false false
C) true false
D) false true

Answer: C — 204 is in [200, 300) → true. 300 is a redirect, not a success, and the strict < 300 makes it false.

---

Q9. [Medium] What is the output?
(function () {
  console.log("Anonymous Fun");
})();
A) Anonymous Fun
B) undefined
C) SyntaxError
D) Nothing — it is never called

Answer: A — the function is wrapped in parens (read as an expression) and invoked immediately with the trailing (). It runs once and prints "Anonymous Fun".

---

Q10. [Hard] Which of these calls throws a ReferenceError?
// (a)
double(5);
function double(n) { return n * 2; }
// (b)
triple(5);
const triple = function (n) { return n * 3; };
A) (a)
B) (b)
C) both
D) neither

Answer: B — function declarations are hoisted, so double(5) works. A const function expression is NOT hoisted (temporal dead zone), so triple(5) throws ReferenceError.

---

Q11. [Medium] What is the output?
function sayHello() {
  console.log("Hi");
  return "helllo";
}
let call = sayHello();
console.log(call);
A) Hi, Hi
B) helllo, helllo
C) Hi, helllo
D) "helllo", "helllo"

Answer: C — the first console.log inside the function prints "Hi". The function returns "helllo", which the second console.log prints.

---

Q12. [Easy] What is the output?
function getEnv() { return "staging"; }
console.log(getEnv());
A) staging
B) "staging"
C) undefined
D) function

Answer: A — getEnv returns "staging" (a Type 3 function: no param, returns a value). console.log prints the string without quotes.
