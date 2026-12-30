console.log("hello world");  // print the message "hello world" to the console
// comments are used to explain the code and are ignored by the JavaScript engine
/*hjh--->multiple line comment
hgjh*/
//variable declaration
var x = 5;  // declare a variable named x and assign it the value 5
console.log(x);  // print the value of x to the console

// let, const, and var are used to declare variables in JavaScript
let y = 10;  // declare a variable named y and assign it the value 10
console.log(y);  // print the value of y to the console

const z = 15;  // declare a constant named z and assign it the value 15
console.log(z);  // print the value of z to the console

//type of data
let name = "John";  // declare a variable named name and assign it the string value "John"  
console.log(name);  // print the value of name to the console
console.log(typeof(name));  // print the type of the variable name to the console

console.log(typeof(x));  // print the type of the variable x to the console

let b = 10.9;  // declare a variable named b and assign it the value 10.9
console.log(b);  // print the value of b to the console
console.log(typeof(b));  // print the type of the variable b to the console

let d = true;  // declare a variable named d and assign it the boolean value true
console.log(d);  // print the value of d to the console
console.log(typeof(d));  // print the type of the variable d to the console

// data types in JavaScript include:
// 1. Number: represents numeric values (e.g., 5, 10.9)
// 2. String: represents text values (e.g., "John")     
// 3. Boolean: represents true or false values (e.g., true, false)
//4. null: represents the absence of any value (e.g., null)
// 5. undefined: represents a variable that has been declared but has not been assigned a value (e.g., undefined)

//difference between var and let
// var is function-scoped, while let is block-scoped
// var can be redeclared and updated, while let can be updated but not redeclared
// var is hoisted to the top of its scope, while let is not hoisted
// while var can be used before it is declared, let cannot be used before it is declared

// we can not redeclare a variable using let in the same scope, but we can redeclare a variable using var in the same scope

var c=x+b
console.log(c)

// we can use the negation operator (!) to negate a boolean value
console.log(!d)  // print the negation of c to the console


// reassigning a variable using let, var also can be reassigned but const cannot be reassigned
let a = 5;
console.log(a);

// const cannot be reassigned

const i= 10;
console.log(i);



// difference between letand const and var
//var--global level scope, function level scope, can be redeclared and updated, hoisted
//let--block level scope, can be updated but not redeclared, not hoisted, also as a global variable it can be accessed outside the block but not inside the block, if it is declared inside the block it can be accessed only inside the block
//const--block level scope, cannot be updated or redeclared, not hoisted    

var greet="evening"

if(1==1)
{
    var greet="morning" // redeclaring the variable greet using var in the same scope
    console.log(greet);
}

function greet1()
{
    var greet="afternoon" // redeclaring the variable greet using var in the same scope         
    console.log(greet);
}   
