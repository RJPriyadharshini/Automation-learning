//while loop
// The while loop is used to execute a block of code as long as a specified condition is true.
// The syntax of the while loop is as follows:
// while (condition) {
//   // code block to be executed
// }    
// The while loop will continue to execute the code block as long as the condition evaluates to true.
// The condition is checked before the code block is executed, so if the condition is false at the beginning, the code block will not be executed at all.
// The while loop can be used to iterate over a block of code multiple times, and it is often used when the number of iterations is not known in advance.
// Example of a while loop that prints the numbers from 1 to 5
let num = 1;    // initialize the variable num to 1
while (num <= 5) {   //condition to check if num is less than or equal to 5
  console.log(num);         
    num++;  // increment the value of num by 1
        // The loop will continue to execute as long as num is less than or equal to 5
}

let i=0
while(i>10)// condition not satisfied, so the code block will not be executed but in do while loop the code
                             // block will be executed at least once
{
  i++
  console.log(i);
}


//do while loop

// The do...while loop is similar to the while loop, but it guarantees that the code block will be executed at least once, even if the condition is false.
// The syntax of the do...while loop is as follows: 
do {
  // code block to be executed
  i++;  // increment the value of i by 1
} while (i>10);  // The loop will continue to execute as long as i is less than or equal to 10
console.log(i);  // The final value of i will be printed after the loop has finished executing


//for loop

// The for loop is used to execute a block of code a specific number of times. 
// It consists of three parts: initialization, condition, and increment/decrement. The syntax of the for loop is as follows:
// for (initialization; condition; increment/decrement) {
//   // code block to be executed
// }  

for (let k=0; k < 5; k++) {  // initialization of k to 0, condition to check if k is less than 5, and increment of k by 1
  console.log(k);  // The loop will continue to execute as long as k is less than 5, and the value of k will be printed each time the loop executes
}

//
let required = true;
while (required) 
{
  console.log(required);
  required=false
}   //ans-true // The loop will continue to execute as long as required is true, and the value of required will be printed each time the loop executes.


//from 1 to 10 give me common multiples of 2 and 5
for(let j=1;j<=10;j++)
{
  if(j%2==0 && j%5==0)
  {
    console.log(j);  // The loop will continue to execute as long as j is less than or equal to 10, and the value of j will be printed if it is a common multiple of 2 and 5
  } 
}

/*for(let j=1;j<=10;j++)
{
  if(j%2==0 || j%5==0)
  {
    console.log(j);  
}
  */

// break statement

// The break statement is used to exit a loop prematurely, before the loop condition is false.    
let num1=0
for (let num2=1; num2<=100;num2++)
{
  if(num2%2==0 && num2%5==0)
  {
    num1++
    console.log(num2)
    if(num1==3)
      break;  // The loop will exit when num1 is equal to 3, and the value of num 2 will be printed each time the loop executes until the break statement is reached
  }
}


for(let i=0;i<=10; i++){
  console.log(i)
} // it print 0 to 10 nnumbers


for(let i=0;i<=10; i++){
  console.log("priya")
} // it print priya 10 times