// Ask the user for a sentence ending with a point
let sentence = prompt("Enter a sentence ending with a point:");

// Initialize counters
let charCount = 0;
let wordCount = 0;
let vowelCount = 0;

// Define vowels
let vowels = "aeiouAEIOU";

// Count characters (including spaces and the final point)
charCount = sentence.length;

// Count words (assuming single spaces separate words)
wordCount = sentence.split(" ").length;

// Count vowels
for (let i = 0; i < sentence.length; i++) {
  let ch = sentence[i];
  if (vowels.includes(ch)) {
    vowelCount++;
  }
}

// Display the results
console.log("Length of the sentence (characters): " + charCount);
console.log("Number of words: " + wordCount);
console.log("Number of vowels: " + vowelCount);