/* Initialize function with value num1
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


/*

*/

function getHumanChoice(choice) {
  prompt("Which do you choose? Rock, Paper, or Scissors")
}


getHumanChoice()