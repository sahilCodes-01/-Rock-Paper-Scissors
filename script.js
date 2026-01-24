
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


function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();

    if (humanChoice === computerChoice) {

        console.log("It's a tie!");
    }


    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        console.log("You win this round!");
        return "human";
    }

    else {
        console.log("You lose this round!");
        return "computer";
    }

}


function playGame() {

    // Scores start fresh for each game
    let humanScore = 0;
    let computerScore = 0;

    for (let round = 1; round <= 5; round++) {
        console.log("Round" + round)

        let humanSelection = getHumanChoice();
        let computerSelection = getComputerChoice();

        let result = playRound(humanSelection, computerSelection);

        // Update scores based on result
        if (result === "human") {
            humanScore++;
        } else if (result === "computer") {
            computerScore++;
        }


        console.log("Score → Human:", humanScore, "Computer:", computerScore);
    }

    // Decide final winner
    if (humanScore > computerScore) {
        console.log("You win the game!");
    } else if (computerScore > humanScore) {
        console.log(" Computer wins the game!");
    } else {
        console.log(" The game is a tie!");
    }


}

playGame();
