
const resultDiv = document.querySelector("#result")
const btns = document.querySelectorAll(".choice")
const scoreDiv = document.querySelector("#score")

//Getting computer choice by random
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


//Compare the HumanChoice and ComputerChoice And get the result
function playRound(humanChoice, computerChoice) {


    if (humanChoice === computerChoice) {

        resultDiv.textContent = "The match is tie"
        return "tie";
    }


    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        resultDiv.textContent = "You win the match ";
        return "human";
    }

    else {
        resultDiv.textContent = "You lose the match"
        return "computer";
    }

}

// Scores start fresh for each game
let humanScore = 0;
let computerScore = 0;

//Update score of each round
function updateScore(winner) {
    if (winner === "human") humanScore++;
    if (winner === "computer") computerScore++;

    scoreDiv.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

//Decide the final winner after 5 roung

function checkGameWinner() {
    if (humanScore === 5) {
        resultDiv.textContent = "You won the game";
        disableButton();
    }

    else if (computerScore === 5) {
        resultDiv.textContent = "You lose the game";
        disableButton();
    }

}

//Stop the checking function after getting winner
function disableButton() {
    btns.forEach((button) => {
        button.disabled = true;
    });
}

//the click button where the event start
//loop thorugh the button which user click and then execute the event function
btns.forEach((button) => {
    button.addEventListener('click', (e) => {
        const humanChoice = e.currentTarget.id;
        const computerChoice = getComputerChoice();

        const winner = playRound(humanChoice, computerChoice);
        updateScore(winner);
        checkGameWinner();
    });
});







