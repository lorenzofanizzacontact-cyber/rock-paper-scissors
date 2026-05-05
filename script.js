console.log("Hello World")

function getComputerChoice() {
    let nombre = Math.random()
    
    if(nombre < 0.33) {
        return "rock"
    }
    else if(nombre < 0.66) {
        return "paper"
    }
    else {
        return "scissors"
    }
}

function getHumanChoice() {
    let choix = prompt("Choisis rock, paper ou scissors")
    return choix
}

    let humanScore = 0
    let computerScore = 0

function playRound (humanChoice, computerChoice) {
    if(humanChoice === "rock" && computerChoice === "scissors") {
        humanScore++
        console.log("Tu gagnes ! rock bat scissors") 
    }
    else if(humanChoice === "rock" && computerChoice === "rock") {
        console.log("Egalité !")
    }
    else if(humanChoice === "rock" && computerChoice === "paper") {
        computerScore++
        console.log("Tu perds ! paper bat rock")
    }    
    else if(humanChoice === "scissors" && computerChoice === "paper") {
        humanScore++
        console.log("Tu gagnes ! scissors bat paper") 
    }
    else if(humanChoice === "scissors" && computerChoice === "scissors") {
        console.log("Egalité !")
    }
    else if(humanChoice === "scissors" && computerChoice === "rock") {
        computerScore++
        console.log("Tu perds ! rock bat scissors")
    }  
    else if(humanChoice === "paper" && computerChoice === "rock") {
        humanScore++
        console.log("Tu gagnes ! paper bat rock") 
    }
    else if(humanChoice === "paper" && computerChoice === "paper") {
        console.log("Egalité !")
    }
    else if (humanChoice === "paper" && computerChoice === "scissors") {
        computerScore++
        console.log("Tu perds ! scissors bat paper")
    }  
}

function playGame () {
    for (let i = 1; i <= 5; i++) {
        let computerChoice = getComputerChoice()
        let humanChoice = getHumanChoice()
        playRound(humanChoice, computerChoice)
    }
    if (humanScore < computerScore) {
        console.log("Computer Win !")
    }
    else if (computerScore < humanScore) {
        console.log("You Win !")
    }
    else {
        console.log("Egalité !")
    }
    
}