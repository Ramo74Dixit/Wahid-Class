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


// let num=999999999

// there will be a certain range in which we will store number 

// let bignum=99999999999999999n

// console.log(typeof bignum)



// Symbol 

// -> for creating unique values we'll use symbol 

// let id1=Symbol()
// let id2=Symbol()

// console.log(id1== id2)

// let a=3;
// let b=3;

// console.log(a+b);

// a ,b -> operands 
// + -operator 

// arithmetic operators 
// + - > addition 
// - -> substraction 
// * -> multiplication
// / -> division
// % -> modulus operator 
// ** -> Power 

// console.log(a+b) 

// 20 

// console.log(a-b)
//-10

// console.log(a*b)

// 200

// console.log(a/b)

// 0.5 

// console.log(a%b)

// - modulus operator (%)-> when you are dividing a number with another number so in that cas if you want to return remainder then you will use modulus operator

// 4 34/10 -> remainder will be 4 

// 3^3 - > 3*3*3

// console.log(a**b);

// 27


// console.log(78%5)

console.log(15%4) 

// 3

console.log(27%5)

// 2

console.log(4**3)

// -> 4*4*4 -> 64


console.log(5**3)

// 5*5*5-> 25*5 ->125


// String+ Number 

console.log("10"+5);

// 105 -> here javascript concatenation will be applied 


// assignment operators 


// it's meant to assign some values to your operands 


// = 

// let a = 10 


// += 

// let a =10;

// a+=5;
// a=a+5;

// console.log(a)

// 15 

// let a=10

// a-=7

// console.log(a);


// comparision operators 

// when you have to compare value b/w two operands then you will use comparision operator 

// it will always return two type of values either true of fale

// Greater than 

console.log(10>5)

// true 

// Less than 

console.log(10<11)

// true 

// Greater than equal to 


console.log(10>=10)

// true 

// less than or equal to 

console.log(10<=10)

// true 

// equality operator 

console.log(10 == 4)
// false 
console.log(10 == "10")
// true - javascript will convert this 10 (which is string) into a number

// if i want a strict checking means there should be no conversion in that case we have to use ===

console.log(10 === "10")
// check type as well as value
// false

// Not Equal 

console.log(10 != 20)

// true

console.log(10 !== "10")

// true -> strict checking


// Logical Operators in Js 


// -> It will be used in conditions 

// And -> if my both conditions will be true only in that case resultant o/p will be true 
// symbol - &&
console.log(false && false)

// or operator - if any of one condition will be true in that case that will be true 
// symbol- ||
// if both conditions will be false only in that case it will be false otherwise in any other condition it will always be true
// console.log(false || false)

// Not operator 

// it will just reverse the result 

// console.log(!true)
// false 

// console.log(!false)

// true

// Increment Operator 

// Post increment 
// let x=5;
// console.log(x++);
// console.log(x);

// 5
// 6

// Pre increment
// console.log(++x);
// console.log(x);
// Decrement Operator 


// let x=5;

// x--;

// console.log(x);

// 4

// let x=5;

// console.log(x++);


// console.log(x)

// Operators Precedence 

// console.log(10+5*2)

// here also bodmas rule will be applied

// console.log((10+5)*2)


// let x=5;

// console.log(++x + x++ + ++x)

// 6+6+8 -> 20 

// pre increment // post increment 

