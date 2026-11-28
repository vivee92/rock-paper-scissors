let humanScore = 0
let computerScore = 0

/* Initialize function with parameter num1
Initialize number generator and attach to num1
Write if else statement
If randomly generated number is 33 or less return the string Rock
If randomly generated number is between 34 and 66 return the string Paper
If randomly generated number is 67 or greater return the string Rock
*/

function getComputerChoice(num1) {
    num1 = Math.floor(Math.random() * 100) + 1
    if (num1 <= 33) {
        return 'Rock'
    } else if (num1 >= 34 && num1 <= 66) {
        return 'Paper'
    } else {
        return 'Scissors'
    }
}


/* Initialize function with choice parameter to get users choice
Create prompt to ask user if they choose rock, paper, or scissors
Write if else statement and assign users choice to choice variable
If Rock assign to choice varaible
If Paper assign to choice variable
If Scissor/Scissors assign to choice variable
If user types anything else return "Not a valid option"
*/

function getHumanChoice(choice) {
  choice = prompt("Which do you choose? Rock, Paper, or Scissors")
  if (choice === "Rock") {
    return "Rock"
  } else if (choice === "Paper") {
    return "Paper"
  } else if (choice === "Scissor" || choice === "Scissors") {
    return "Scissors"
  } else {
    return "Not a valid choice"
  }
}  

/* Inititalize playRound function
Assign it two parameters: humanChoice and computerChoice
Make humanChoice parameter case insensitive so that user can use any capitalization they want
Write code for the function to console.log a string value representing the winner
Increment the humanScore or ComputerScore varaible absed on the round winner
*/

function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.lowerCaseTo
  if (humanChoice === "rock" && computerChoice === "Rock") {
    console.log("DRAW!")
  } else if (humanChoice === "rock" && computerChoice === "Paper") {
    console.log("You lose!")
  } else if (humanChoice === "rock" && computerChoice === "Scissors") {
    console.log("You've done it! You win!")
  }
  
  if (humanChoice === "paper" && computerChoice === "Paper") {
    console.log("DRAW!")
  } else if (humanChoice === "paper" && computerChoice === "Scissors") {
    console.log("You lose!")
  } else if (humanChoice === "paper" && computerChoice === "Rock") {
    console.log("You've done it! You win!")
  }
  
  if (humanChoice === "scissors" && computerChoice === "Scissors") {
    console.log("DRAW!")
  } else if (humanChoice === "scissors" && computerChoice === "Rock") {
    console.log("You lose!")
  } else if (humanChoice === "scissors" && computerChoice === "Paper") {
    console.log("You've done it! you win!")
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection)