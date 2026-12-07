/*Pseudo code: 
1. let the number of flips start at zero 
2. let the number of "heads" flip start at zero 
3. Let the number of "tails" flip start at zero
4. let the number of "wins" start at zero 
since "if else" statements are usually the default, I've started with that but pivot if needed
5. Define my "Flipcoin function and implement binary logic since the only choices are heads and tails"
6. Implement "math random" and "random number"
7. If the randomized number is less than 0.5, generate "heads" as the result
8. Else (aka equal to or greater than 0.5), generate "tails" as my result
9. End game if: the total number of flips 
* note - I think I will need to reassign some variables like I did in the mock interview 
* note - change name of branch to "coin toss" or "coin flip"
* note - make buttons larger and center them on page

*/

var gameTitle = "Coin Toss Game";
let totalFlips = 0;
let headsCount = 0;
let wins = 0;
let flipsRemaining = 10;

const coinSides = [["Heads", "Tails"]];
const flipHistory = [];
const scoreboard = [0,0]; 
const latestWins = [];

const lastFlipDate = new Date(2026, 12, 4);



const headsBtn = document.getElementById("heads-btn");
const tailsBtn = document.getElementById("tails-btn");
const resetBtn = document.getElementById("reset-btn");
const resultMessage = document.getElementById("result-message");
const winsDisplay = document.getElementById("wins");
const totalFlipsDisplay = document.getElementById("total-flips");
const historyDisplay = document.getElementById("history");
const flipsRemainingDisplay = document.getElementById("flips-remaining");
const timeDisplay = document.getElementById("last-flip-time")

function flipCoin(playerFlip) {
    const randomNum = Math.random(); /*note - will have to add boolean logic to this action since "math.random" isn't automatically binary */
    let result = "";  
    /*I will reassign result because it will either be heads or tails */
    /* "Math" is the object and "random" is the function */
    /* note - change to nested arrays and indexing */

    if (randomNum < 0.5) {
        result = coinSides[0][0];
    } else {
    result = coinSides[0][1];

    winsDisplay.textContent = scoreboard[0]; 
    totalFlipsDisplay.textContent = [0]; 
    flipsRemainingDisplay.textContent = 10; 
    
}
}

const firstLetter = result[0];
if (playerFlip.length > 0) {
    totalFlips++;
}
/* adding an "if" statement to decrease the value of the remaining flips available) */

if (flipsRemaining > 0) {
    flipsRemaining--;
}

flipHistory.push(firstLetter);
if (flipHistory.length > 5) {
    flipHistory.shift();
}

lastFlipDate.setTime(Date.now());

if (playerFlip === result) {
    wins++;
    scoreboard[0] = wins;
    
latestWins.unshift(result);
if(latestWins.length > 3) {
    latestWins.pop();
}

resultMessage.textContent = gameTitle + ": You guessed " + playerFlip + " and you won!";
} else { 
const losses = totalFlips - wins;
scoreboard[1] = losses;
resultMessage.textContent = gameTitle + ": Landed on " + result + " and you lost :( Total losses: " + scoreboard[1];
}

/* if (playerFlip === result) {
    wins = wins + 1;
    return "Congrats, you win!";
 } else {
   return "Sorry, try again" */

   function resetGame() {
    wins = 0;
    totalFlips = 0;
    flipsRemaining = 10;
    headsCount = 0;
    scoreboard[0] = 0;
    scoreboard[1] = 0;
    latestwins.length = 0;
    flipHistory.length = 0; 
  
    historyDisplay.textContent = "None yet"; 
    timeDisplay.textContent = "Not flipped yet";
    resultMessage.textContent = "Click a button to toss the coin or reset the game";

}

headsBtn.addEventListener("click", function() {
    flipCoin("Heads");
});

tailsBtn.addEventListener("click", function() {
    flipCoin("Tails");
});

resetBtn.addEventListener("click", resetGame);
