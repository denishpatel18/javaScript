
/* ++++++++++++ This only work in console Not vs code+++++++++ */

let gameNum = 10;

let userNum = prompt("Guess the game number");

while(userNum != gameNum){
    userNum = prompt("Ypu entered worng number. Guess again:");
}

console.log("Congratulations, You Guess th Rigth number ");