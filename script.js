
const getComputerChoice = function() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random()*3);
    return choices[randomIndex];
}

let humanScore = 0;
let computerScore = 0;
let roundsplayed = 0;
const maxRounds = 5;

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


const handleChoice = function(choice) {
    const computerChoice = getComputerChoice();
    const result = playRound(choice, computerChoice);
    alert(result);
    roundsplayed++;
    if (roundsplayed === maxRounds) {
        playGame();
    }
}

const playGame = function() {
    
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




const rock = document.createElement("button")
rock.setAttribute("style", "color: blue; background-color: white;")
rock.addEventListener("click", () => {handleChoice("rock");})
rock.textContent = "Rock";
document.body.appendChild(rock);
const scissors = document.createElement("button")
scissors.setAttribute("style", "color: red; background-color: white;")
scissors.addEventListener("click", () => {handleChoice("scissors");})
scissors.textContent = "Scissors";
document.body.appendChild(scissors);
const paper = document.createElement("button")
paper.setAttribute("style", "color: green; background-color: white;")
paper.addEventListener("click", () => {handleChoice("paper");})
paper.textContent = "Paper";
document.body.appendChild(paper);

