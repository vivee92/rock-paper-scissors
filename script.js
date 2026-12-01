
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
        return 'rock'
    } else if (num1 >= 34 && num1 <= 66) {
        return 'paper'
    } else {
        return 'scissors'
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
    return "rock"
  } else if (choice === "Paper") {
    return "paper"
  } else if (choice === "Scissor" || choice === "Scissors") {
    return "scissors"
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

function playGame() {
  let humanScore = 0
  let computerScore = 0
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();



  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase()
  
    if (human === computerChoice) {
      console.log(`You both chose ${human}! It's a draw! Player: ${humanScore}. Computer: ${computerScore}`)
    } else if (
              (human === 'scissors' && computerChoice === "paper") ||
              (human === 'rock' && computerChoice === "scissors") || 
              (human === "paper" && computerChoice === "rock")) {
        humanScore++;
        console.log(`You chose ${human} and the computer chose ${computerChoice}. You win! Player: ${humanScore}. Computer: ${computerScore}` )
    } else {
         computerScore++
         console.log(`Oh no! ${human} was not the right choice. You lose! Player: ${humanScore}. Computer: ${computerScore}`);
        
    }
  }

  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice())

  console.log("---Final Results---")
  console.log(`Human: ${humanScore}. Computer: ${computerScore}`)

  if (humanScore < computerScore) {
    console.log("Sorry!! The Computer won this time")
  } else if (humanScore > computerScore) {
    console.log("Good job! You beat the computer!")
  } else {
    console.log("DRAW!")
  }

 
}
/* create playGame function around playRound function -
create loop to call playRound five times
edit playRound function to add a point to whoever wins each round
declare the winner, whoever has more points after five rounds
*/

playGame()

