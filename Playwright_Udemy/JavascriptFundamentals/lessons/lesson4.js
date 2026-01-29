//Constional satatements and loops

var age = 9;

if(age < 18){
    console.log("You are a minor.");
}else if(age === 18){
    console.log("You just became an adult.");  
}else{``
    console.log("You are an adult.");
};

//for loop

for(let i=1; i<=5; i++){
    console.log("Iteration number: " + i);
}

//for of loop
let colors = ["Red", "Green", "Blue"];
for(let color of colors){
    console.log(color);
}   
//ES6 of loop iterates over the values of an iterable object like an array

colors.forEach(clr => {
    console.log(clr);
})

//while loop
let count = 1;      
while(count <= 5){
    console.log("Count is: " + count);
    count++;
}

