// inheritance
//inheritance is the main piller in object oriented programming
// one class can inherit/acquire the properties, methos of another class
// the class which inherits the properties of other is known ad subclass(derived class, child class)
//the class whose properties are inherited is known as superclass
// extends keyword used for inheritance

const Person=require("./class")

class Pets extends Person
{
    get Location()
    {
        return "china"
    }
  
    constructor(firstname,lastname)
    {
        // call parent class constructor  using super keyword
        super(firstname,lastname)
    }

}

let pet=new Pets("sam","san")
pet.fullname()
console.log(pet.location)
