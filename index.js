//conditional statement

 
let  light ="yellow";

if( light=== "red") {
    console.log("stop");

} else if( light === "yellow"){
    console.log("ready");

}else if( light=== "green") {
    console.log("go"); 

} else {
    console.log("light khrab ha shyd.");
}
//modulous operator

let number =10;

if (number % 2===0) {
    console.log("its even number"); //agar remainder 0 hoga to even
} else {
    console.log("its odd number"); // agar remainder 1 hoga to odd
}

// basic boundary line check

let marks = 45;

if (marks >= 40) {
    console.log("congratulation");

} else {
    console.log("you are fail, plaese try again");
}
 let myAge = 16;

 if(myAge >= 18) {
    console.log("you given vote");

 } else {
    //18 mein s apni age minus kr k saal nikalna
    let gap =18 -myAge;
    console.log("ap abhi chotay hain" + gap + "saal bad aaega")
 }

 let n1 = 50;
 let n2 = 80;

 if ( n1> n2) {
    console.log("first num is greater:" +n1);

 } else {
    console.log("second num is greater:" +n2 );
 }

 let age =20;
 let membership = true;
  
 if ( age >= 18 && membership){
    console.log("Access granted");

 } else {
    console.log("Acess denied");
 }
 // ternary operators

 let yourage =20;

 let result = (yourage >=18)? "Adult" : "Minor";
 
 console.log("Result:" ,result);
