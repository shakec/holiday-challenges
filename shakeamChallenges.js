/*
HOLIDAY BREAK: JAVASCRIPT CHALLENGES
Complete each function. Work from top to bottom; later challenges combine earlier skills.
Run with Node.js: node challenges.js
*/

'use strict';

// EASY
// 1. Greeting: Return "Welcome back, NAME!" using the name provided.
function greeting(name) { 
    return `Welcome back, ${name}`
}
console.log(greeting('Jiren'))

// 2. Temperature: Convert Celsius to Fahrenheit. Formula: (C * 9/5) + 32.
function toFahrenheit(celsius) { 
  let c = celsius
  return (c * 9/5) + 32
}
console.log(toFahrenheit(6.67)) // should return 44.06
console.log(toFahrenheit(32)) // should return 89.6

// 3. Even or Odd: Return "even" or "odd" for a whole number.
function evenOrOdd(number) { }

// 4. Count Vowels: Return the number of vowels (a, e, i, o, u) in a string.
// Treat uppercase and lowercase letters the same.
function countVowels(word) { }

// 5. Find the Highest: Return the largest number in an array.
// Assume the array contains at least one number.
function highestNumber(numbers) { }

// MEDIUM
// 6. Remove Duplicates: Return a new array containing each value only once.
// Keep the original order.
function removeDuplicates(items) { }

// 7. Word Counter: Return an object whose keys are words and values are
// the number of times each word appears. Ignore letter case and punctuation.
function wordCount(sentence) { }

// 8. Student Average: Given an array of scores, return the average.
// Return 0 for an empty array.
function averageScore(scores) { }

// 9. Movie Filter: Given an array of movie objects with title and rating,
// return only movies with a rating of 8 or higher.
function highlyRatedMovies(movies) { }

// 10. Shopping Cart: Each item has name, price, and quantity.
// Return the total cost of all items.
function cartTotal(cart) { }

// HARD
// 11. Character Search: Given an array of character objects, return the
// character whose name matches searchName (case-insensitive). Return null if absent.
function findCharacter(characters, searchName) { }

// 12. Group by Nation: Given character objects with a nation property,
// return an object grouping characters into arrays by nation.
function groupByNation(characters) { }

// 13. Async User Lookup: Fetch JSON from url and return the parsed data.
// Throw a useful error if the response is not OK.
async function fetchData(url) { }

// 14. Retry: Run asyncTask up to attempts times. Return the first successful
// result. If all attempts fail, throw the last error.
async function retry(asyncTask, attempts) { }

// 15. Library Manager: Build a class that stores books.
// Methods: addBook(book), removeBook(id), findBook(id), getAvailableBooks().
// A book has id, title, author, and checkedOut (boolean).
class LibraryManager {
  constructor() { }
  addBook(book) { }
  removeBook(id) { }
  findBook(id) { }
  getAvailableBooks() { }
}

// Suggested self-checks (uncomment after completing the challenges):
// console.log(greeting("Aang"));                    // Welcome back, Aang!
// console.log(toFahrenheit(0));                     // 32
// console.log(evenOrOdd(7));                        // odd
// console.log(countVowels("Katara"));               // 3
// console.log(findHighest([4, 10, 2]));             // 10
// console.log(removeDuplicates([1, 1, 2, 3, 2]));   // [1, 2, 3]
// console.log(wordCount("Hi hi, team!"));           // { hi: 2, team: 1 }
// console.log(averageScore([80, 90, 100]));         // 90
// console.log(highlyRatedMovies([{title:"A",rating:9},{title:"B",rating:7}]));
// console.log(cartTotal([{name:"Tea",price:3,quantity:2}])); // 6

module.exports = {
  greeting, toFahrenheit, evenOrOdd, countVowels, removeDuplicates, wordCount,
  averageScore, highlyRatedMovies, cartTotal, findCharacter, groupByNation,
  fetchData, retry, LibraryManager
};
