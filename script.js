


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
  choice = ""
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
  /*let rock = document.querySelector('#rock');
  let paper = document.querySelector('#paper');
  let scissors = document.querySelector("#scissors");
  let results = document.querySelector("#results")*/
  const buttons = document.querySelectorAll('#choices button')
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const humanChoice1 = button.id
      const computerChoice1 = getComputerChoice();
      playRound(humanChoice1, computerChoice1)
    })
  })


function disableButtons() {
  buttons.forEach((button) => {
    button.disabled = true
  })
}


  

  function playRound(humanChoice, computerChoice) {
    const human = humanChoice
  
    if (human === computerChoice) {
      /*console.log(`You both chose ${human}! It's a draw! Player: ${humanScore}. Computer: ${computerScore}`)*/
      results.textContent = `You both chose ${human}! It's a draw! Player: ${humanScore}. Computer: ${computerScore}`
    } else if (
              (human === 'scissors' && computerChoice === 'paper') ||
              (human === 'rock' && computerChoice === 'scissors') || 
              (human === 'paper' && computerChoice === 'rock')) {
        humanScore++;
        /*console.log(`You chose ${human} and the computer chose ${computerChoice}. You win! Player: ${humanScore}. Computer: ${computerScore}` )*/
        results.textContent = `You chose ${human} and the computer chose ${computerChoice}. You win! Player: ${humanScore}. Computer: ${computerScore}`
    } else {
         computerScore++
         /*console.log(`Oh no! ${human} was not the right choice. You lose! Player: ${humanScore}. Computer: ${computerScore}`);*/
         results.textContent = `Oh no! ${human} was not the right choice. You lose! Player: ${humanScore}. Computer: ${computerScore}`
    } 
    checkWinner()
  }
  function checkWinner() {
  if (computerScore === 5) {
    results.textContent = "It's all over, the machines have won";
    disableButtons()
  } else if (humanScore === 5) {
      results.textContent = "You've done it! You won and stopped the robots!"
      disableButtons()
  }  
}


  /*console.log("---Final Results---")*/

  /*console.log(`Human: ${humanScore}. Computer: ${computerScore}`)*/



 
}


playGame()

console.log(getHumanChoice())
console.log(getComputerChoice())