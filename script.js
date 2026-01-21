// 1 create the function called getComputerChoice
// 2 write return for maths random method
//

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
        result = "scissors"
    }
    return result;
}

console.log(getComputerChoice());