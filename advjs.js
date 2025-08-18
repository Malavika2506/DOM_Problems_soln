// Convert These to Arrow Functions
//greet someone
const greet = (name) => {
    return "Hello, " + name + "!";
};
console.log(greet("Malavika")); // Output: Hello, Malavika!


//add two numbers 
var add =(x, y) =>{
    sum = x+y;
    console.log(sum);
}
add(3,5);

//check if a number is even
var num = (x) => {
    if(x%2==0){
        console.log("even number");
    }
    else{
        console.log("Odd Number");
    }
}
num(7);

//get the length of string
const getLength = (str) => {
    return str.length;
};
console.log(getLength("Hello"));

//Convert to uppercase

const upper = (str) => {
    return str.toUpperCase();
};
console.log(upper("Hello"));

//Return the square of a number

const square = (x) => {
    return x*x;
};
console.log(square(5));


//Return the first character of a string
const string = (str) => {
    return str[0];
};
console.log(string("Hello"));

// Say welcome
const welcome = (name) => {
    return "Welcome, " + name + "!";
};
console.log(welcome("Malavika"));


//Check if age is 18 or older
const isAdult = (age) => {
  return age >= 18;
};
console.log(isAdult(21));


//Multiply three numbers
var mul =(x, y, z) =>{
    mul = x*y*z;
    console.log(mul);
}
mul(3,5,1);



