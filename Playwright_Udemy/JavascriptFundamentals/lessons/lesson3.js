//Objects

var person = {
    firstName: "John", 
    lastName: "Doe",
    age: 30,
    heLikes: ["Reading", "Traveling", "Cooking"]
}

console.log(person.firstName); //accessing property using dot notation
console.log(person['lastName']); //accessing property using bracket notation
console.log(person.heLikes[1]); //accessing second element of the heLikes array in person object
console.log(person['heLikes'][0]); //accessing first element of the heLikes array in person object using bracket notation


//Array

var fruits = ["Apple", "Banana", "Cherry"];
console.log(fruits[0]); //accessing first element of the array
console.log(fruits.length); //getting the length of the array
