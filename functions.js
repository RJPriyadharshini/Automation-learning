//function
//block of code
//function is keyword

function add(a,b)
{
    return a+b
}

let sum=add(2,3)
console.log(sum)

// anonymus function- this function do not have name 
// this function can be assign to a variable
// arrow function
// arrow function is a shorter syntax for writing functions in JavaScript

let sumofintegers=function(c,d)
{
    return c+d
    }
let sumofintegers1=(c,d)=>c+d // arrow function
console.log(sumofintegers(2,3))
console.log(sumofintegers1(2,3))        

// arrow function
const sayhello=() =>{
    console.log("hello")
}

const sayhi=(namevalue,age)=>{
    console.log(`hi ${namevalue}`)

}
sayhi("wish",20)

