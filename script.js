
const getComputerChoice = function() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}
console.log(getComputerChoice());

const getHumanChoice = function(){
    const userInput = prompt("Please enter rock, paper, or scissors.");
    return userInput.toLowerCase();
}
console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

const playRound = function(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }
    else if (humanChoice === "rock") {
        if (computerChoice === "scissors") {
            humanScore++;
            return "You win! Rock beats scissors.";
        }
        else {
            computerScore++;
            return "You lose! Paper beats rock.";
        }
    }
    else if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            humanScore++;
            return "You win! Paper beats rock.";
        }
        else {
            computerScore++;
            return "You lose! Scissors beats paper.";
        }
    }
    else if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            humanScore++;
            return "You win! Scissors beats paper.";
        }
        else {
            computerScore++;
            return "You lose! Rock beats scissors.";
        }
    }
   
}

const playGame = function() {
    for (let i = 0;i<5;i++){
        const humanSelect = getHumanChoice();
        const computerSelect = getComputerChoice();
        console.log(playRound(humanSelect, computerSelect));
    }
}