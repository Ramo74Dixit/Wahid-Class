// how to print a statement in javascript

/*this is 
my multiline comment */

// console.log("Hello World !!")

// let name="Wahid"

// let = it's used for creating variable 
// name= variable name
// Ram -> actual value


// In javascript for creating variables there are 3 types 

// var name="Ram"
// let age= 22;
// const city="Delhi";

// let - 

// if anyone wants to change the value , value can be changed 

// let age=20;
// age =25;
// console.log(age);

// const pi =3.14;
// pi=10;

// console.log(pi)
// reassign of value is allowed in this case
// var name="wahid";
// name="Tariq";
// console.log(name)

// Data Types 

// Here is javascript , i can store data in these formate 

// 1. String
// 2. Number
// 3. Boolean
// 4. Undefined
// 5. Null
// 6. BigInt
// 7. Symbol

// String - when we want to store a text data then we have to use String 

// let name="Ram"
// console.log(typeof "Ram")
// Ram will be string 


// let age=22;

// let salary=50000

// console.log(typeof 50000)


// Boolean -> True/ False 0/1 

// let isLoggedIn=true

// console.log(typeof false)

// let name;

// console.log(name);

// when any value is not assigned to variable in that case it will print undefined

// Null - when we will provide intentionally empty value 

// let user = null
// there will be no value at all


// what is differnce b/w null and undefined


// if there is a variable and we are trying to acess that variable befor initalization 

// 1. in case of var it will return undefined
// 2. in case of let and const it will return an error 


// for creating variables there are some set of rules 

// rule 1-> we can't start a variable name with number 

// let 1name="Ram" 

// rule 2 -> space is not allowed 

// let first name="Wahid" 
// rule 3-> Reserved keywords are not allowed
// let let =20

// Rule 4- Special Characters are not allowrd 

// let @name="Ram"

// let user-name="Ram"


// let name="Ram"

// let name='Ram'


// 22 -> integer
// 22.965 -> float 
// -10 -> negative number 


// In javascript there will be no biforcation for any type of number 


// Bigint 


let num=999999999

// there will be a certain range in which we will store number 

// let bignum=99999999999999999n

// console.log(typeof bignum)



// Symbol 

// -> for creating unique values we'll use symbol 

let id1=Symbol()
let id2=Symbol()

console.log(id1== id2)



