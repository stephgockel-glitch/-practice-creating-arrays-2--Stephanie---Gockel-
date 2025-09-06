// arrays2.js

// Task 1: Initialize Array with seven "Hello"
let arr1 = new Array(7).fill("Hello");
console.log("Task 1:", arr1);

// Task 2: Fill part of it with "Hi" from index 2 to 4
arr1.fill("Hi", 2, 5);
console.log("Task 2:", arr1);

// Task 3: Create new array length 5, fill with index * 10
let arr2 = new Array(5);
for (let i = 0; i < arr2.length; i++) {
  arr2[i] = i * 10;
}
console.log("Task 3:", arr2);
