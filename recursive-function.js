function reverseString(str){
    if (str === ""){ // Base case
        return ""; 
    } return reverseString(str.slice(1)) + str[0]; //Recursive case
}


console.log(reverseString("hello"));
console.log(reverseString("factorial"));
console.log(reverseString("fibonacci"));
console.log(reverseString("u"));
