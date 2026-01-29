//concatination and interpolation
let firstName = "John"; 
let lastName = "Doe";
let age = 25; 
var concatination =   "Hello, " + firstName + " " + lastName + "! You are " + age + " years old." //concatination    
console.log(concatination);
console.log(`Hello, ${firstName} ${lastName}! You are ${age} years old.`); //interpolation

//Relational Operators

var a = 10>5; //greater than
var b = 5<10; //less than   
var c = 10>=10; //greater than or equal to
var d = 5<=10; //less than or equal to    

//comparision operators
var e = 10==10; // loosely equal to (checks value only)
var g = 10!='10'; //loosely not equal to (checks value only)
var f = 10===10; //strictly equal to (checks value and type)

//logical operators
var x = true && false; //logical AND, it gives false if any one operand is false
var y = true || false; //logical OR, it gives true if any one operand is
var z = !true; //logical NOT, it gives the opposite boolean value
console.log(6 != 10);  // gives true if values are not equal
console.log(6 == '6'); // gives true if values are equal does not check type
console.log(6 === '6'); // gives false if values are equal but types are not
console.log(6 !== '6'); // gives true if values or types are not equal