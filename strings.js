//strings
// string is a sequence of characters
// string can be created using single quotes, double quotes, or backticks
let str1 = 'Hello'; // using single quotes
let str2 = "World"; // using double quotes   

// string methods

//length
console.log(str1.length); // returns the length of the string

// slice 
// slice method extracts a section of a string and returns it as a new string
let str3 = str1.slice(0, 4); // extracts the characters from index 0 to index 3 (not inclusive of index 4)
console.log(str3); // prints "Hell" 

console.log(str1[1]); // prints "e" - accessing the character at index 1 of str1

//split
// split method splits a string into an array of substrings based on a specified separator
let str4 = "Hello World";
let arr = str4.split("o"); // splits the string at each occurrence of "o"
console.log(arr); // prints ["Hell", " W", "rld"] - the string is split into an array of substrings     

let day="tuesday"
let day1=day.split("s") // splits the string into an array of characters
console.log(day1[1]) // prints "u" - accessing the character at index 1 of the array

//trim
// trim method removes whitespace from both ends of a string
let str5 = "   Hello World   ";
console.log(str5.trim()); // prints "Hello World" - whitespace is removed from both ends of the string  

//parseint
// parseInt method parses a string and returns an integer-conversion of string to integer

let date="23"
let nextdate="27"
let diff=parseInt(nextdate)-parseInt(date) // converts the strings to integers and subtracts them
console.log(diff) // prints 4 - the difference between the two integers     

//to string
// toString method converts a number to a string
let num = 123;
console.log(num.toString()); // prints "123" - the number is converted to a string

//string concatination
// string concatenation is the process of combining two or more strings into one string 
// we can use the + operator to concatenate strings
let newquote="priya"
let newquote1=" is a good girl"
let newquote2=newquote+newquote1 // concatenates the two strings
console.log(newquote2) // prints "priya is a good girl" - the two strings are concatenated into one string  

// indexOf
// indexOf method returns the index of the first occurrence of a specified value in a string
let str6 = "Hello World";
console.log(str6.indexOf("o")); // prints 4 - the index of the first occurrence of "o" in the string    

//concatination using indexOf
let value=newquote1.indexOf("good",5)// finds the index of "good" in newquote1 starting from index 5

//occurrence of a character in a string ////
let count=0
let val="tuesday is a good day"
let val1=val.indexOf("day")
while(val1!==-1)
    {
        count++
        val1=val.indexOf("day",val1+1)
    }     
console.log(count)