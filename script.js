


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



function playGame() {
  let humanScore = 0
  let computerScore = 0
  const humanSelection = getHumanChoice();
  const computerSelection = getComputerChoice();
  let rock = document.querySelector('.rock')
  rock.addEventListener('click', (event) => {
    console.log("Clicked")
  })



  function playRound(humanChoice, computerChoice) {
    const human = humanChoice.toLowerCase()
  
    if (human === computerChoice) {
      console.log(`You both chose ${human}! It's a draw! Player: ${humanScore}. Computer: ${computerScore}`)
    } else if (
              (human === 'scissors' && computerChoice === 'paper') ||
              (human === 'rock' && computerChoice === 'scissors') || 
              (human === 'paper' && computerChoice === 'rock')) {
        humanScore++;
        console.log(`You chose ${human} and the computer chose ${computerChoice}. You win! Player: ${humanScore}. Computer: ${computerScore}` )
    } else {
         computerScore++
         console.log(`Oh no! ${human} was not the right choice. You lose! Player: ${humanScore}. Computer: ${computerScore}`);
        
    }
  }

  /*playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice())*/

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


playGame()

