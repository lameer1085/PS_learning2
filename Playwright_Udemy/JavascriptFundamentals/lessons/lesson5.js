//functions

//Declarative function
function greet(){
    console.log('Hello ');
}   
greet(); //function call

//Annonymous function
//sayHi(); // This will cause an error
//Difference between declarative and annonymous function is that declarative function can be called before its declaration due to hoisting whereas annonymous function cannot be called before its declaration

let sayHi = function(){
    console.log('Hi');
}   
sayHi(); //function call

//Function with parameters
function add(a, b){
    return a + b; //returning the sum of a and b
}
let sum = add(5, 10); //function call with arguments
console.log('Sum is: ' + sum); //printing the sum

//Function with default parameters
function multiply(a, b=2){ //b has a default value of 2 
    return a * b; //returning the product of a and b
}

//ES6 or arrow function
let multiplyByTwo = (a) =>{
    console.log('Multiplying by two ' + (a*2));
}
multiplyByTwo(5); //function call with argument

//helper function
import {printConsole} from '../helpers/printFunctions.js';
printConsole('This is a message from the helper function.');
//helper.multiplyByThree(4); //returns 12

import * as helper from '../helpers/printFunctions.js';
var rslt = helper.multiplyByThree(4); //returns 12
helper.printConsole('This is a message from the helper function.');
helper.printConsole('4 multiplied by 3 is: ' + rslt);