// array is an collection of values
// array can hold values of any type

// let marks=Array(6) //creating an array of size 6,it will stroe the the 6 values of any type

// let marks=[10,20,30,40,50,60] //creating an array of size 6 and storing the values in it

let marks= new Array(10,20,30,40,50,60) //creating an array of size 6 and storing the values in it

console.log(marks[2]) // printing the value at index 2

// array methods

//assigning values to an array-update
marks[3]=100
console.log(marks) // printing the updated value

console.log(marks.length) // printing the length of the array

// adding a value to the end of the array
marks.push(70) // adding a value to the end of the array
console.log(marks) // printing the updated array    

// removing a value from the end of the array
marks.pop() // removing a value from the end of the array
console.log(marks) // printing the updated array           

// adding a value to the beginning of the array
marks.unshift(5) // adding a value to the beginning of the array
console.log(marks) // printing the updated array    

//we will give the value it will give the index of that value
console.log(marks.indexOf(30)) // printing the index of the value 30

//includes method will check if the value is present in the array or not
console.log(marks.includes(30)) // printing true if the value 30 is present in the array, otherwise false   

//slice method will return a new array containing the elements from the original array starting from the specified start index and ending at the specified end index (not inclusive)
submarks=marks.slice(2,5) // creating a new array containing the elements from index 2 to index 4 (not inclusive of index 5) of the original array
console.log(submarks) // printing the new array

//splice method will remove the elements from the original array starting from the specified start index and ending at the specified end index (not inclusive) and return a new array containing the removed elements   
removedmarks=marks.splice(2,3) // removing the elements from index 2 to index 4 (not inclusive of index 5) of the original array
console.log(removedmarks) // printing the removed elements
console.log(marks) // printing the updated array    

//sort method will sort the elements of the array in ascending order
marks.sort() // sorting the elements of the array in ascending order
console.log(marks) // printing the sorted array     

//reverse method will reverse the elements of the array
marks.reverse() // reversing the elements of the array
console.log(marks) // printing the reversed array   

//itirating through an array using for loop

for (let i=0;i<marks.length;i++)
{
  console.log(marks[i]) // printing the elements of the array using for loop
    }

    //sum of all the elements of an array
let sum=0   
for (let i=0;i<marks.length;i++)
{
  sum=sum+marks[i] // adding the elements of the array
}
console.log(sum) // printing the sum of all the elements of the array           


// array functions
//reduce method will reduce the elements of the array to a single value by applying a function to each element of the array
//reduce method will take two arguments, a callback function and an initial value
let total=marks.reduce(function(accumulator,currentValue)
{
  return accumulator+currentValue // adding the elements of the array
},0) // initial value is 0  
console.log(total) // printing the total of all the elements of the array

let total1=marks.reduce((sum,mark)=>sum+mark,0) // using arrow function to add the elements of the array
console.log(total1) // printing the total of all the elements of the array


//filter method will create a new array containing the elements of the original array that satisfy a specified condition
//filter method will take a callback function as an argument


var scores=[12,13,14,16] // creating an array of scores
var evenscores=[]
for (let i=0;i<scores.length;i++)
{
  if(scores[i]%2==0) // checking if the score is even
  {
   evenscores.push(scores[i]) // adding the even scores to the evenscores array
  }
}
console.log(evenscores) // printing the even scores // 12,14,16

//fileter method will create a new array containing the elements of the original array that satisfy a specified condition
let newfilterscores=scores.filter(scores=>scores%2==0) // perform the condition is satisfied or not
console.log(newfilterscores) // printing the even scores using filter method // 12,14,16


//map method will create a new array containing the results of applying a specified function to each element of the original array
// create a new array with even numbers of scores and myltiply each value with 3

let newmapscores=scores.map(scores=>scores*3) // creating a new array with the results of multiplying each element of the original array by 3
console.log(newmapscores) // printing the new array with the results of multiplying each element of the original array by 3 // 36,39,42,48

let totalarray=newmapscores.reduce((sum,val)=>sum+val,0) // using reduce method to add the elements of the newmapscores array
console.log(totalarray) // printing the total of all the elements of the newmapscores array // 165

//chaining the array methods- write in single line
let totalarray1=scores.filter(scores=>scores%2==0).map(scores=>scores*3).reduce((sum,val)=>sum+val,0) // chaining the array methods to get the total of all the elements of the newmapscores array
console.log(totalarray1) // printing the total of all the elements of the newmapscores array // 165 


//sort
let fruits=["banana","apple","mango","grapes"] // creating an array of fruits
fruits.sort() // sorting the elements of the array in ascending order
console.log(fruits) // printing the sorted array of fruits // apple,banana,grapes,mango

// sort in numbers some times it will not work properly because it will sort the numbers as strings so write custom logic to sort the numbers in ascending order
let numbers=[10,5,20,15] // creating an array of numbers
numbers.sort((a,b)=>a-b) // sorting the elements of the array in ascending order using custom logic
console.log(numbers) // printing the sorted array of numbers // 5,10,15,20

//sort in descending order
numbers.sort((a,b)=>b-a) // sorting the elements of the array in descending order using custom logic
console.log(numbers) // printing the sorted array of numbers // 20,15,10,5    

