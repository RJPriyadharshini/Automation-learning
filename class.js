

// export to another file
module.exports = class Person
{
    age=25  // class property
    get location()  /// getter methohd is used to acces the properties
    {
        return "canada"
    }
    constructor(firstname,lastname)  // instance variable
    {
        this.firstname=firstname // constructor
                                // constructor is a method which executes by default when you create object of the class
        this.lastname=lastname
    }
    // methods
    fullname()
    {
        console.log(this.firstname+this.lastname)
    }

}

// let person=new Person("tim","joe")  /// new operator used to create a object and we access the property of the class
// let person1=new Person("priya","R")
// console.log(person.age)   // normal property
// console.log(person.location)   // getter method property
// console.log(person.fullname())
// console.log(person1.fullname())

//constructor used to initialize or setup the initial values

// objects are allow access to the class methods
// methods- methods are function inside the class
// methods are calling dot operator
class LoginPage{
     constructor(company){   // constructor also accept parameter
        this.nameval="white"
        this.age=18 
        this.company=company // this keyword is used to 
     }


    login(){
        console.log("login called")
    }
    sayhello(){

    }
}

const loginpageobj= new LoginPage()  // create object
loginpageobj.login()//calling the login method
console.log(loginpageobj.age)

const loginpageobj2= new LoginPage("youtube") 
console.log(loginpageobj2.company)