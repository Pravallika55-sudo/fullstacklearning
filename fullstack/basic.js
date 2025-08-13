// ====================
// PHASE 1 — JavaScript Basics Practice
// ====================

// Q1 — Variables & Data Types
var city = "hyd";
const birthYear = 2004;
let isStudent = true;
console.log("Q1:", city, birthYear, isStudent);

// Q2 — Operators
if (10 > 5) {
  console.log("Q2: 10 is greater than 5");
}
if (4 !== "4") { // strict comparison
  console.log("Q2: 4 is not equal to '4'");
}

// Q3 — Strings & Template Literals
let name = "pravallika";
console.log(`Q3: Hello, my name is ${name} and I am learning JS`);

// Q4 — Arrays & Objects
let colors = ["pink", "blue", "black"];
let car = { brand: "audi", model: "ferari", year: 2025 };
console.log("Q4:", colors[1]);     // blue
console.log("Q4:", car.brand);     // audi

// Q5 — Conditionals
let marks = 8; // example value
if (marks >= 5) {
  console.log("Q5: Pass");
} else {
  console.log("Q5: Fail");
}

// Q6 — Loops
console.log("Q6: Numbers 1 to 5");
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

console.log("Q6: Colors using for...of");
for (let color of colors) {
  console.log(color);
}

console.log("Q6: Colors using for...in");
for (let index in colors) {
  console.log(index, colors[index]);
}

// Q7 — Functions
function greet(number) {
  return number ** 2;
}

const greetArrow = (a, b) => a + b;

console.log("Q7: Square of 5 =", greet(5));         // 25
console.log("Q7: Sum of 3 and 7 =", greetArrow(3, 7)); // 10
