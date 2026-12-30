// objects
//object is a collection of properties

let person = {
    firstname:"tim",
    lastname:"joe",
    age:24,
    fullname: function()
    {
        console.log(this.firstname+this.lastname)
        
    }
}

console.log(person.firstname)
console.log(person['firstname'])
//change the value
person.firstname="priya"
console.log(person.firstname)

// add the property
person.gender="female"
console.log(person)

// delete the property
delete person.gender
console.log(person)

// verify the property exists or not---using "in"
console.log("gender" in person)

// print all the properties/values in the objects

for(let key in person) 
{
    console.log(person[key])
}
