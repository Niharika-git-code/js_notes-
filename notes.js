// console.log ("niharika jha ")
let accountemail = "niharika.jha@example.com"


const accountid ="12345"
accountcity =" jaipur";
accountpass = "24256562"
accountemail="niharikajha@gmail.com"
//  console.table([accountid, accountemail, accountpass, accountcity])

//  not using var beacuse of issues in block and functional scope 

"use strict";    // treat all js code as newer version

// code should be readable 
// can use EMCA standards (European Computer Manufacturers Association) for good implementations

// *************DATA TYPES************** 

//console.log (typeof null) // object , empty 
let score = "33"
//console.log (typeof (score))
//let score = "33ab";
//let score = null;
//let score = undefined;
let valueInNumber = Number(score)  // convert string to number
// console.log (typeof valueInNumber);

// console.log (valueInNumber);// NAN not a number 

// boolean 1- true 0-false 
// "string " -true  ;  "" - false

//*******operators *******/

//console.log ("1" + 2)  
//console.log (1+"2")
//console.log(1+2+"3") // 33
//console.log ("1"+ 2+2) // 122


let gamecounter =100;
//gamecounter ++; // increments by 1 
++ gamecounter; // increments by 1
//console.log(gamecounter);


//console.log (null >=0) // true  it converts null to  number 
//console.log (null >0) // false // because null is treated as 0 and the signs of equality (==) and comprison works different 
//console.log (null ==0) // false
//console.log (null > 0) // false

// === checks data type double checking (strict checking)
// == checks only value which 

// primitive call by value 
// non primitive call by reference

// JS is a dynamically typed language because we dont specify data types

// {key = "value"}  object literal
// [1,2,3,4] array literal
const  intro = "niharika";
const mood = "happy";
//console.log (`hello my name is ${intro} and i am ${mood}`)// try this method instaed of + right method to implement output 

const name = new String("niharika");
// diffrent methods 
//console.log(name[0]) 
//console.log(name.indexOf("a"))
//console.log(name.charAt(2))
//console.log(name.lastIndexOf("a")) // if multiple same characters
// .includes if contains or not
//console.log(name.length)
//console.log(name.toUpperCase())
// trim - removes extra spaces (end , start )
//console.log(name.replace("k","K")) // replace (old , new)

//console.log (Math .abs(-4)) // absolute value positive- positive ; negative - positive
// ,round - roundoff value
//console.log (Math.floor(4.7)) // removes decimal part

//console.log(Math.random()) // generates random number between 0 to 1
//console.log(Math.random()*10+1) // generates random number between 1 to 10

const min=15;
const max = 45;
//console.log (Math.floor(Math.random()*(max-min+1))+min) // generates random number between min to max


let date = new Date( 2025, 3 , 6 , 9 , 30 ); // months starts from 0 
// typeof - object
//console.log(date.toLocaleString())
let myarray =[1,2,3,4,5]

// .push  to add , .unshift to add at start

// splice and slice
const my1 = myarray.splice(1,4) // removes elements from original array and returns removed elements
//console.log(my1)
//console.log (myarray)
//console.log(myarray.slice(1,3)) // returns elements from index 1 to 3 (excluding 3)

const heroes_marvel =["spiderman", "ironman", "thor"]
const heroes_dc =["superman", "batman", "flash"]

let allheroes = heroes_dc.concat(heroes_marvel) // merges two arrays 
console.log(allheroes)

// .flat(ifinity) - flattens the array or merges multiple arrays loop

console.log (Array.isArray("niharika")) // checks if array or not -bollean 
console.log( Array.from("niharika")) // converts string to array , it can contain  only key or can values 
// in case of it will return an empty array 

// object literals - {key : value}


let mycard = Symbol("card1")
const Data = {
    name: "niharika",
    "full name": "niharika jha",
    [mycard]: "card1"

}
console.log(Data["name"]) // important 
 // Object.freeze(object)  makes object immutable


 // DOM  document object model 