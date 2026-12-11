/* function binaryToDec(x) { 
  x = x.toString(); // this is used to start off the string and also to define x 
  let dec = 0;   // this is simply used to give a value for dec 
  for (let i = 0; i < x.length; i++); // this is used to determine the length and identify where you should be adding 
  let place = x.length - i; // this is used to find where the 1's and 0's are placed within the binary code 
  let decimal = 2 ** place // this is used to essentially show what "equation" to use for the numbers we have 
  dec = x[1] * decimal; //  this is used to get the total or the outcome of the equation we have 
console.log(dec); // used to get an output 
} */
/* 
binaryToDec(10010); */ //  used to check the code by giving an example 
// when 1 shows up find corresponding number and add it all up 0 always equals nothing , complete this by using a string 

/* function binaryToDec(x) { 
  x = x.toString();
  let dec = 0;
  let place = x.length - i - 1;; 
  let decimal = 0; 
  for (let i = 0; i < x.length; i++);
  decimal = 2 ** place;
  dec += x[1] * decimal;
console.log(dec); // used to get an output 
}

binaryToDec(10010); */

// whalens way 
/* function binaryToDec(binary){
  let decimal = 0;
  for (let i = 0; i < binary.length; i++);{
    if (binary[binary.length - i- 1]){

    }
  }
  return decimal;
}
binaryToDec("0101");

function decToBinary() {
  let binary = "0";
  while(integer > 0) {
  binary = integer % 2;
  integer = Math.floor(integer / 2);
} 
console.log(binary);
}
decToBinary(5);
// review the chart given on the paper

 */

let x = [1, 2, 6, 9, 5];
let y = [1, 6, 3, 8];
let z = [];

