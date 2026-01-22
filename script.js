// 1 create the function called getComputerChoice
// 2 write return for maths random method
//write function called getHumanChoice
// write method to prompt user for input
// write input condition for rock paper scissors`

function getComputerChoice() {
    const num = Math.random();
    let result = "";

    if (num < 0.33) {
        result = "paper"
    }
    else if (num < 0.66) {
        result = "rock"
    }
    else {
        result = "scissors"
    }
    return result;
}

function getHumanChoice() {
    let write = prompt("Enter rock, paper, or scissors:");
    return write.toLowerCase().trim();

    if (write === "paper" || write === "rock" || write === "scissors") {
        return write;
    }

}

let computerScore = 0;
let humanScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {

        console.log("It's a tie!");
    }


    else if (humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++
        console.log("you win! rock beats scissors");
    }
    else if (humanChoice === "paper" && computerChoice === "rock") {
        humanScore++
        console.log("you win! paper beats rock");
    }

    else if (humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++
        console.log("you win! scissor beats paper");
    }

    else {
        computerScore++
        console.log("you lose! " + computerChoice + " beats " + humanChoice);

    }

}
// Get the player's choice once and store it
let humanSelection = getHumanChoice();
// Get the computer's choice once and store it
let computerSelection = getComputerChoice();

// Log the stored choices to verify they are correct
console.log("Human choice:", humanSelection);
console.log("Computer choice:", computerSelection);

playRound(humanSelection, computerSelection);
