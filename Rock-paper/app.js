let yourScore=0;
let computerScore=0;
const choices = document.querySelectorAll('.choice');
const msg = document.querySelector('.msg');
const userScoreDisplay= document.querySelector('#user-score');
const computerScoreDisplay = document.querySelector('#computer-score');






choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


playGame = (userChoice) => {
    console.log("user choice", userChoice);
    //generate computer choice
    const computerChoice = generateComputerChoice();
    console.log("computer choice", computerChoice);

    //compare choices
    if (userChoice === computerChoice) {
        drawGame();
    }
    else{
        let userWins = true;
        if(userChoice === "rock"){
            userWins = computerChoice === "paper"? false : true;
        }
        else if(userChoice === "paper"){
            userWins = computerChoice === "scissors"? false : true;
        }
        else if(userChoice === "scissors"){
            userWins = computerChoice === "rock"? false : true;
        }
        showWinner(userWins , userChoice, computerChoice);

    }
}


showWinner = (userWins,userChoice,computerChoice) => {
    if (userWins) {
        yourScore++;
        userScoreDisplay.innerText = yourScore;
        msg.innerText = `You Win! ${userChoice} beats ${computerChoice}`;
        msg.style.backgroundColor = "#386641";
        // You can add more logic here to update the UI or scores
    } else {
        computerScore++;
        computerScoreDisplay.innerText = computerScore;
        msg.innerText = `Computer Wins! ${computerChoice} beats ${userChoice}`;
        msg.style.backgroundColor = "#BC4749";
        // You can add more logic here to update the UI or scores

    }
}



generateComputerChoice = () => {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
};


const drawGame = () => {
    msg.innerText = "It's a Draw!. Play again!";
    msg.style.backgroundColor = "#49416D";
    // You can add more logic here to update the UI or scores
}