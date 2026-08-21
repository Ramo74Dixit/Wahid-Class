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

// console.log(15%4) 

// // 3

// console.log(27%5)

// // 2

// console.log(4**3)

// // -> 4*4*4 -> 64


// console.log(5**3)

// 5*5*5-> 25*5 ->125


// String+ Number 

// console.log("10"+5);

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

// console.log(10>5)

// true 

// Less than 

// console.log(10<11)

// true 

// Greater than equal to 


// console.log(10>=10)

// true 

// less than or equal to 

// console.log(10<=10)

// true 

// equality operator 

// console.log(10 == 4)
// false 
// console.log(10 == "10")
// true - javascript will convert this 10 (which is string) into a number

// if i want a strict checking means there should be no conversion in that case we have to use ===

// console.log(10 === "10")
// check type as well as value
// false

// Not Equal 

// console.log(10 != 20)

// true

// console.log(10 !== "10")

// true -> strict checking


// Logical Operators in Js 


// -> It will be used in conditions 

// And -> if my both conditions will be true only in that case resultant o/p will be true 
// symbol - &&
// console.log(false && false)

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


// Condition Statement 

// if there is a condition which is true then we want to execute some code at that time we will use 
// conditional CSSLayerStatementRule

// if 
// if else 
//     nested if
// ternary operator


// if your age is greater than 20 you can drive 

// let age=24;
// let hasLicense=true
// if(age>20 && hasLicense=== true){
//     console.log("You can drive");
// }else{
//     console.log("You can not drive")
// }
// can we write multiple conditions
// if else -> if my condition will not be true else block will be executed

// nested if else 
// if there is condition and when that condition is true then we are checking another condition then that will be known as neted if else 

// let username="wahidf";
// let password="12345";

// if(username=="wahid"){
//     if(password==="1234"){
//         console.log("Loggedin Successfully")
//     }else{
//         console.log("Password is wrong")
//     }
// }else{
//     console.log("Username is incorrect")
// }

// else if 

// if marks >=90 print - A
// if marks >=80 print - B
// if marks >=70 print - C
// if marks >=60 print - D
//   print - F


// let marks=65;

// if(marks>=90){
//     console.log("A")
// }else if(marks>=80){
//     console.log("B")
// }else if(marks>=70){
//     console.log("C")
// }else if(marks>=60){
//     console.log("c")
// }else{
//     console.log("Fail")
// }


// Ternary Operator 

// - it's just a short form of if else condition 

let age =10;
//  if(age>=20){
//     console.log("Adult")
//  }else{
//     console.log("Minor")
//  }
// condition ? true Value : false Value 
// age>=20 ? console.log("Adult") : console.log("Minor")


// there is a number given and we have to check it it even or odd 

// let number=8

// number%2 === 0 ? console.log("Number is even") : console.log("Number is odd")


// Loops in programming language 

// when you have to repeat a block of code again and again in that case we will use loops . 

// 1. for loop -> when we know how many times i have to repeat this process 
// 2. while loop -> when we know only condition then we will use while loop
// 3. do while loop -> when basically if my condition is false ,in that case as well if i want to run my block of code at least onece


// print number from 1 to 100 


// syntax of for loop 

// for(initalization ; condition ; increment/decrement){
//     // block of code
// }

// let i;
// for( i=1;i<=100 ;i++){
//     console.log(i);
// }

// console.log(i);

// initalization -> condition will be checked -> increment/decrement will happen

// write a program to print even number b/w 1 and 20

// for(let i=1;i<=20;i=i+2){
//     console.log(i);
// }



// syntax 

// while(condition){
//     // code
// }


// let i=1;

// while(i<=10){
//     console.log(i);
//     i++;
// }

// print table of 2 using while loop


let i=1;

while(i<=10){
    console.log(2*i)
}

// do while loop 

// if in first check of condition itself if my condition will be false and at lease once i want to execute my code then we will use do while loop

let x = 5;
console.log(++x + x++ + x)

// ++ x -> you will immedialy increase value and use increased value as well 

// x++ -> you will increase value immediatly but if there is any operation then operation will be done by previous value and in next operation we will use increased value

// ++x -> 6 

// x++ -> 6 -> 7

// 12 + 7 -> 19


// x=5;

// x++;

// console.log(x)


// function 

// function is a resuable block of code that will perform specific task 

// without a function :

// basic structure of a function in js 

function functionName(){
    // code 
}

// function defnition // declaration
// for calling any function you have to write it like this functionName()

function Addition(a,b){
    console.log(a+b);
}

// in function defnition the values that we will pass will be known as parameters

// if we are passing actual values at time of function calling that will be 
// known as function arguments.

// if you want to pass multiple parameters then we can pass that as well 

// Return Keyword 

// if i don't want my function to print any thing i just want my function to return a value then we will use this return key word

// this function will send this value outside the function.

// if anything you will write after return keyword that will not be 
// executed


// function expression-

// when we will store a function value in a variable that will be known as function expression 

// arrow function

// -- it will be shorter syntax for writing a function 

// implicit return - if our function have single task to do then there is no 
// need to write return keyword , i can simple return without writing a return keyword 

// when we will write return keyword , that will be known as explicit return .

let a=5;
let b=6;

// console.log(a+b);

let c=9;
let d=8;

// console.log(c+d);

// if i have to execute same block of code again and again then we will define that thing in function and try to execute it 

function greet(name){
    console.log(name);
}

greet("Ram");
greet("Wahid");
// function calling 
// greet();
// greet();
// greet();
// greet();

// function with parameters

// function Addition(a,b){
//     console.log(a+b);
// }

// Addition(7,9);
// Addition(12374,8734287);

// formula for calculation simple interest - pa* i* t/100 

// function calculateSimpleInterest(pa,i,t){
//     console.log((pa*i*t)/100);
// }

// calculateSimpleInterest(9000,20,2);

// const result=function MultiplyThreeValues(a,b,c){
//     return (a*b*c);
//     console.log("Hey Wahid");
// }

// const result =(a,b,c)=>{
//     // if there is no operation needs to be done here then we will write in single line as well
//     return a+b*c
// }

// const result =(a,b,c)=>a*b*c


// const x=MultiplyThreeValues(9,8,7)

// console.log(x)


// Calculator Program using function 


// Addition 
// substraction 
// multiply 
// division 

// function calculator(a,b,operator){
//     if(operator === "+"){
//         return a+b;
//     }
//     if(operator === "-"){
//         return a-b;
//     }
//     if(operator === "*"){
//         return a*b;
//     }
//     if(operator === "/"){
//         return a/b;
//     }

//     return "Invalid Operator "
// }

// console.log(calculator(5,6,"+"))
// console.log(calculator(15,6,"-"))
// console.log(calculator(5,6,"*"))
// console.log(calculator(12,6,"/"))
// console.log(calculator(5,6,"%"))

// Bmi Calculator - 

// formula = weight / height*height 

// function CalculateBmi(weight,height){
//     let result= weight/(height*height);
//     if(result<1){
//         return "Underweight"
//     }
//     if(result>1 && result <1.25){
//         return "Normal"
//     }
//     if(result>1.25 && result <=2.9){
//         return "overweight";
//     }
//     else{
//         return "Obese"
//     }

// }

// let bmi=CalculateBmi(68,5.5);


// console.log(bmi)


// categorise on basis of bmi 

// below 1 - underweight
//  1-1.25 -> normal 
//  1.25-2,9 -> overweight 
//  3+ -> obese 





























