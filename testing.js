/**
 * A script to demonstrate various random generation functions.
 */

// Function to generate a random integer within a specified range (inclusive).
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Function to generate a random string of a specified length.
function generateRandomString(length) {
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

// --- Main Execution ---

console.log("Generating random values...");

// Generate and display a random integer.
const randomNumber = getRandomInt(1, 100);
console.log(`Random number between 1 and 100: ${randomNumber}`);

// Generate and display a random string of 12 characters.
const randomString = generateRandomString(12);
console.log(`Random string of 12 characters: ${randomString}`);

// You can easily modify the values to get different random results.
const anotherRandomNumber = getRandomInt(10, 50);
console.log(`Another random number between 10 and 50: ${anotherRandomNumber}`);

const anotherRandomString = generateRandomString(8);
console.log(`Another random string of 8 characters: ${anotherRandomString}`);
