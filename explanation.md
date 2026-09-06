// Document Object Model (Dom)

-> When we will create any html page to browser then it will be converted into a tree like structure. 


-> Dom is a programming interface that allows javascript to access and 
manipulate html elements 


-> What is a document ???

document simply refers to current webpage


Primary Methods through which i can access elements using js 

1. Accessing Elements through id 

document.getElementById("Id")

2. Query Selector 

- if you want to select elements on the basis of css selector then we will use query selector 

document.querySelector("CSS SELECTOR")

innerText Method - when you want to change the text of any element you will use inneretext method 

innerHtml -> it is simply meant that you can acess or change html 
of this element 

// when i'm clicking on button i want to change the 
text of heading 3rd to "Hello how are you "


// CreateElement Method -

when i have to create a new html element at that time i will use create 
element method 

Syntax-:

document.createElement("tagName")

appendChild Method -

After Creating the element if you want to inject it in your webpage , you will use 
appendChild Method 

Syntax:-

parent.appendChild(child)

# if you want to create multiple elements using document.createElement method 

Remove Child -

if you want to remove a current existing child so for that we 
will use remove Child method. 

Syntax -:

parent.removeChid(child)

classList - 

Classlist will be used to add css for html elements , add or remove
to toggle classes as we will use classList method. 

.add method 
.remove method
.toggle 


// What is event in javascript ??

-> Any action that you will take on your webpage that will be event in js .

Examples -

button click - click event 
keyboard key press - event 
keyboard key release- event 
form submit - event 


User have to listen these events then he can perform accordingly 

User -> Button Click -> Javascript -> Heading Should be changed 


onClick 

- it's an event handler , when you will click on any element in that case thsi will be executed.


2. addEventListener()-:


addEventListener will be when we want to listen any event 


Syntax-:

element.addEventListener("event",function(){
    alert("clicked")
})


Difference between onClick vs addEventlistener 


KeyDown-
=========


keydown will be occured when any user will press any button in keyboard

when any user is basically clicking on enter button then a messaged should be printed.

KeyUp-
======

when anyone will release any pressed button and at that time you want to trigger an event 
so for that you will use keyup


submit 


submit will be executed when we are submiiting any form 


this will generally applied on form tag.


PreventDefault()-:

Browser have a default behaviour for some html elements. 

- when i am submitting the form it's reloading the page , now if i want to prevent this 
for that you have to preventDefault() method

// what is this event 


it will be an object , which will provide information about current event 

// 


// forEach
// Map
// Filter
// find
// Sort
// Reduce

// Callback Function in javascript
// - when we will pass a function as a argument inside another function then that will
// be known as callback function

// function greet(name){
// console.log("Hello"+name);
// }

// function processedUser(callback){
// callback("Wahid")
// }

// processedUser(greet);

// For Each -> when on each array element if i have to execute a function then that will be done using forEach Method

// let numbers=[1,2,3,4,5,6];

// numbers.forEach(function(num){
// console.log(num*2);
// })

// numbers.forEach((x)=>console.log(x*2));

// let fruits = ["Grapes","Mango","Apple"];

// Perform operation with help of index

// fruits.forEach((x,index)=>{
// console.log(index,x);
// })

// Limitation of forEach

// -> forEach will never return a new Array

// Map ()
// -> Task will be the same but it will return a new array

// let numbers=[3,4,5,6,7];

// let thrice=numbers.map(x=>{
// return x*2;
// })
// console.log(numbers);
// console.log(thrice);

// foreach vs map

// let students=[
// {name:"Wahid",amount:"60"},
// {name:"Ram",amount:"50"}
// ]

// let result = students.map(x=>
// x.name
// )

// console.log(result);

// let numbers = [10, 17, 20, 27, 30, 35];

// filter method - if i want to filter values on the basis of some condition and return it in a new array we will use filter method

// let result=numbers.filter(x=>x%2 === 0)
// console.log(numbers)
// console.log(result)

// let students = [
// { name: "Rahul", marks: 85 },
// { name: "Aman", marks: 45 },
// { name: "Priya", marks: 72 },
// { name: "Neha", marks: 32 }
// ];

//. if i want users with marks > 50

// let filtereduser=students.filter(x=>x.marks>50);

// console.log(filtereduser);

// where to use find method

// when you want to return the first matching element

// let numbers = [10, 20, 30, 40, 50];

// let result=numbers.find(x=>x>25)

// console.log(result);

// let students = [
// { id: 101, name: "Rahul" },
// { id: 102, name: "Aman" },
// { id: 102, name: "Priya" }
// ];

// let result=students.find(x=>x.id===103);

// console.log(result);

// if value will not be matched it will return undefined

let numbers = [100, 60, 30, 40];

// // in x there will be final calculated value
// // in y there will be current value

// let result=numbers.reduce((x,y)=>{
// return x+y;
// },0)

// console.log(result);

// Find out maximum value in this array using reduce method

// let maxvalue=numbers.reduce((maximumvalue,currentvalue)=>{
// return currentvalue>maximumvalue?currentvalue:maximumvalue
// },numbers[0]);

// console.log(maxvalue);

// Sort Method

// numbers.sort();
// it is basically sort values on the basis of string
// console.log(numbers)

// on the basis of numbers if you want to sort it

// numbers.sort((a,b)=>a-b);

// console.log(numbers);


1. Scope 
2. Hoisting 
3. Closures 
4. CallBack Functions 
5. Higher Order Functions 


# Scope 

-> It's simply meant that in which part of program i can acess my variables 


var a =5

function result(){
    console.log(a)
}


1. Global Scope 
2. Function Scope 
3. Block Scope 

# Global Scope 

any variable which we are basically declaring outside any function or block that will be known as global scope. 

# functional Scope

if i am declaring any variable inside the function then i can acess that variable outside the function 

# Block Scope 

-> let and const are block scoped 
-> var is not block scoped 

# block scoped is simply meant that if any variable is declared within{} , you can access that variable only inside that block .

# Hoisting 

-- Javascript will register declaration of variable in memory before excution of code . 

-- is let and const are hoisted or not ??

# yes let var and const all these three will be hoisted ??

# why i can not acess let and const type variables before initalization??

-- These variable let and const will be in temporal dead zone

# Temporal Dead Zone 

-- Time between Variable Declaration to Variable Initalization will be known as temporal Dead Zone 


# function hoisting 

3. Closures 
=============

Outer Function 

Inner Function

All the variables which are there in outer function can be accessed inside inner function even if outer function is finished.

# Callback Function 

it's a function where will passs another function as argument

# Higher Order Function 

Higher order is a function 

1. A function which will accept another function as argument Or
2. Or should return a function 


Difference between Callback vs HoF

- the function that will be passed as argument will be known as callback 
- the function that will accept or return function will be hof 


// Counter Closure 

Counter 

Count:0

[+]

On each click Counter value should be increased

# Synchronous Js 
-- you will execute your code line bye line 

console.log("1")
console.log("2")
console.log("3")

# Asyncrhonous Js 
- the code that will take less time that will executed first and then the remaining code will be executed 


# setTimeOut 

- printing 2 after 5 seconds 


Syntax -

setTimeout(function,delay)

# delay will always be passed in ms 
# 1s= 1000 ms 


# setInterval -:

when you want to perform same operation repeatedly after same time interval then we will use setInterval 

setInterval(function,interval)

// Digital Counter 

setTimeOut and SetInterval 

setTimeOut - it will be excuted 
setInterval - It will be excuted repeatedly 

Callback Hello 

when multiple asynchronous operation will be nested inside on another in callback function then it will be deeply nested.

Promise 

- it will represent to an object which will store result of asynchronous operation :

-- Result can be pending (Pending) -> operation is currently happening 
-- Result will be completed (Fullfilled) -> operation successfully
-- result will be failed (Rejected)-> operation is failed 

what is async await 

To handle promise it is easier syntax 

async will make any function asynchronous 


async function getData(){

}

// promise will wait for result

fetch(url of api )

What is an api ??

-> when i'm clicking on any url that should return me all users that are over there on my website 

-> write an api that will return users with age>25.

-> apis for login signup 





