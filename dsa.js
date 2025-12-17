// dsa.js - Interactive + Clean Output (Use this one!)

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function countUniqueElements(arr) {
  if (!arr || arr.length === 0) return 0;
  return new Set(arr).size;
}

function askInput() {
  rl.question('\nEnter numbers (space separated): ', (input) => {
    input = input.trim();

    if (input.toLowerCase() === 'exit') {
      console.log("Goodbye!");
      rl.close();
      return;
    }

    const nums = input.split(' ').map(Number).filter(n => !isNaN(n));
    const unique = countUniqueElements(nums);

    console.log(`Array        : [${nums.join(', ')}]`);
    console.log(`Unique Count : ${unique}`);
    console.log(`Unique Items  : [${[...new Set(nums)].sort((a,b) => a-b).join(', ')}]`);

    askInput(); // Loop again
  });
}

console.log("=== Unique Elements Counter ===");
console.log("Enter numbers like: 1 2 2 3 4 4");
console.log("Type 'exit' to quit\n");

askInput();