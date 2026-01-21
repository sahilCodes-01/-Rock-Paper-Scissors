// 1 create the function called getComputerChoice
// 2 write return for maths random method
//write function called getHumanChoice
// write method to prompt user for input
// write input condition for rock paper scissors`

function getComputerChoice() {
    const num = Math.random();
    let result = "";

    if (num >= 0.5 && num < 0.75) {
        result = "paper"
    }
    else if (num < 0.5) {
        result = "rock"
    }
    else {
        result = "scissor"
    }
    return result;
}

console.log(getComputerChoice());


function getHumanChoice() {
    let write = prompt("Enter rock, paper, or scissor:");

    if (write ==="paper" || write ==="rock"|| write ==="scissor") {
        return write;
    }
    }
    console.log(getHumanChoice()); 