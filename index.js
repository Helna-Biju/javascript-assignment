// 1) Loop 1..10
console.log("1) Numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) console.log(i);

// 2) Sum of an array
function sumArray(arr) {
  return arr.reduce((sum, n) => sum + n, 0);
}
console.log("\n2) Sum of [1,2,3,4,5]:", sumArray([1, 2, 3, 4, 5]));

// 3) Largest number in an array
function findLargest(arr) {
  return Math.max(...arr);
}
console.log("\n3) Largest in [10, 5, 22, 8]:", findLargest([10, 5, 22, 8]));

// 4) Even or Odd
function isEvenOrOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log("\n4) 7 is:", isEvenOrOdd(7));
console.log("4) 12 is:", isEvenOrOdd(12));

// 5) Reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log('\n5) Reverse "hello":', reverseString("hello"));

// 6) Merge two arrays using spread
const a = [1, 2];
const b = [3, 4];
const merged = [...a, ...b];
console.log("\n6) Merged arrays:", merged); // [1, 2, 3, 4]

// 7) Filter even numbers with ES6 filter
const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter(n => n % 2 === 0);
console.log("\n7) Evens from [1,2,3,4,5,6]:", evens); // [2, 4, 6]

// 8) Template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;
console.log("\n8) Template literal message:", msg);

// 9) Arrow function
const greet = name => `Hello, ${name}`;
console.log("\n9) Arrow greet('Bob'):", greet("Bob"));
