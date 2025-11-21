// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseAString(str) {
    let reversed = "  ";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
console.log(reverseAString("javascript"))



















// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function palindrome(str) {
    let start = 0;
    let end = str.length - 1;
    while (start < end) {
        if (str[start] !== str[end]) {
            return false;
        }
        start++;
        end--;
    }
    return true;
}
console.log(palindrome("madam"))
console.log(palindrome("hello"))





















// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9

function maximumNumber(arr) {
    let max=arr[0];

    for (let i =1; i<arr.length; i++) {
        if (arr[i] > max) {
            max=arr[i];
        }
    }
    return max;
}
    let number=[1, 5, 3, 9, 2];
    console.log(maximumNumber(number));




















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

// 5!=5*4*3*2*1=120

function factorial(n){
    let result=1;
    for (let i=n; i>0; i--){
        result=result*i;
    }
    return result;
}
console.log(factorial(5));



















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)



function Prime(num){
    if (num<=1){
        return false;  
    }
    for(let i=2; i<num; i++){
        if (num%i==0){
            return false;

        }
    }
    return true;
}
console.log(Prime(7));
console.log(Prime(10));


















// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function RemoveDuplicates(arr){
    let newArr=[];
    for(let i=0; i<arr.length; i++){
        let repeat=false;
        for(let j=0; j<newArr.length; j++){
            if(arr[i]==newArr[j]){
                repeat=true;
                break;
            }
        }
        if(!repeat){
            newArr.push(arr[i]);
        }
    }
    return newArr;
}
let Numbers=[1, 2, 2, 3, 4, 4, 5];
console.log(RemoveDuplicates(Numbers));


















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55




















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"


function capitalizeWords(sentence) {
    let words = sentence.split(" "); 
    let capitalizedWords = [];

    for (let i = 0; i < words.length; i++) {
        let word = words[i];
        if (word.length > 0) {
            let capitalizedWord = word[0].toUpperCase() +word.slice(1);
            capitalizedWords.push(capitalizedWord);
        } else {
            capitalizedWords.push(word);
        }
    }
    return capitalizedWords.join(" ");
}
let Sentence = "hello world from javascript";
console.log(capitalizeWords(Sentence)); 

















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function areAnagrams(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let arr1 = str1.split("");
    let arr2 = str2.split("");

    arr1.sort();
    arr2.sort();

    for (let i = 0; i<arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false; 
        }
    }

    return true; 
}
console.log(areAnagrams("listen", "silent")); 
console.log(areAnagrams("hello", "world"));   


















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]


function chunkArray(arr, size) {
    let result = [];
    let i = 0;

    while (i< arr.length) {
        let chunk = []; 
        for (let j=0; j< size && i < arr.length; j++) {
            chunk.push(arr[i]);
            i++;
        }
        result.push(chunk); 
    }
    return result;
}
let numb = [1, 2, 3, 4, 5, 6, 7];
console.log(chunkArray(numb, 3)); 

















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPairSum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] + arr[j] == target) {
                return [arr[i], arr[j]]; 
            }
        }
    }
    return null;
}
let numbers = [10, 5, 2, 7, 8, 3];
console.log(findPairSum(numbers, 10)); 




















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]


function rotateLeft(arr, n) {
    let rotated = [];
    let len = arr.length;

    n=n % len;

    for(let i = n; i < len; i++) {
        rotated.push(arr[i]);
    }

    for(let i = 0; i < n; i++) {
        rotated.push(arr[i]);
    }

    return rotated;
}
let num = [1, 2, 3, 4, 5];
console.log(rotateLeft(num, 2)); 


















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]




















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }


function charFrequency(str) {
    let freq = {}; 

    for(let i = 0; i < str.length; i++) {
        let char = str[i];
        if (freq[char]) {
            freq[char] += 1;     
        } else {
            freq[char] = 1;  
        }
    }
    return freq;
}
console.log(charFrequency("hello"));




















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]




















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function findLongestWord(sentence) {

    let words = sentence.split(" "); 
    let longestWord = words[0];     

    for (let i = 1; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i]; 
        }
    }
    return longestWord;
}
let sentence = "The quick brown fox jumped over the lazy dog";
console.log(findLongestWord(sentence)); 

















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
    let freq = {}; 
    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        if (freq[element]) {
            freq[element] += 1;
        } else {
            freq[element] = 1;
        }
    }
    let maxCount = 0;
    let mostFrequentElement = null;
    for (let key in freq) {
        if (freq[key] > maxCount) {
            maxCount = freq[key];
            mostFrequentElement = key;
        }
    }
    if (!isNaN(mostFrequentElement)) {
        return Number(mostFrequentElement);
    }
    return mostFrequentElement;
}
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2])); 
console.log(mostFrequent(['a', 'b', 'c', 'a', 'b', 'a'])); 



















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)


function sortAnArray(arr) {
    let len = arr.length;
    for (let i = 0; i < len - 1; i++) {
        for (let j = 0; j < len - 1 - i; j++) {
            if (arr[j].age > arr[j + 1].age) {
                
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
let people = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];

console.log(sortAnArray(people));





















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function firstNonRepeatingChar(str) {
    let freq = {}; 
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        if (freq[char]) {
            freq[char] += 1;
        } else {
            freq[char] = 1;
        }
    }
    for (let i = 0; i < str.length; i++) {
        if (freq[str[i]] === 1) {
            return str[i];
        }
    }
    return null;
}
console.log(firstNonRepeatingChar("swiss")); 
console.log(firstNonRepeatingChar("aabbcc")); 



















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        let found = false;
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] == arr2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result.push(arr1[i]);
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        let found = false;
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result.push(arr2[i]);
        }
    }

    return result;
}
let array1 = [1, 2, 3];
let array2 = [3, 4, 5];
console.log(symmetricDifference(array1, array2)); 
