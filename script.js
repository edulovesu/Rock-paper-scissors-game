
const getComputerChoice = function() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

const getHumanChoice = function(){
    let userInput;
    do {
        userInput = prompt("Please enter rock, paper, or scissors.");
        if (userInput === null) return null; // Cancel button
        userInput = userInput.toLowerCase();
        if (!["rock", "paper", "scissors"].includes(userInput)) {
            alert("Invalid choice! Please enter rock, paper, or scissors.");
        }
    } while (!["rock", "paper", "scissors"].includes(userInput));
    return userInput;
}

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
    for (let i = 0; i < 5; i++){
        const humanSelect = getHumanChoice();
        if (humanSelect === null) {
            alert("Game cancelled!");
            return;
        }
        const computerSelect = getComputerChoice();
        console.log(playRound(humanSelect, computerSelect));
    }
    console.log(`\n=== FINAL SCORES ===`);
    console.log(`Human: ${humanScore}`);
    console.log(`Computer: ${computerScore}`);
    if (humanScore > computerScore) {
        alert(`You win the game! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    } else if (computerScore > humanScore) {
        alert(`Computer wins! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    } else {
        alert(`It's a tie! Final Score - You: ${humanScore}, Computer: ${computerScore}`);
    }
}

playGame();