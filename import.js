// import the class from anoter file
// form importing we use the export keyword
// wereever we need to use these properties and class we need to export the class
// before class name we need enter the export keyword
// export class classname

// and were need to use the class methods use the import keyword
// import{classname} from "./filename "

// if we enter export default class classname means
// in the import we no need to use the curlybrasis for the class name


const Person=require('./class')


let person=new Person("jothi","R")
console.log(person.fullname())