let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const genCompChoice = () => {
   const options = ["rock", "paper", "scissors"];
   const randomIdx = Math.floor(Math.random() * 3);
   return options[randomIdx];
};

const drawGame = () => {
    msg.innerText = "Game was Draw!";
};

const showWin = (userWin) => {
    if (userWin) {
        msg.innerText = "You Win!";
    } else {
        msg.innerText = "You Lose!";
    }
};

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    console.log("User Choice:",userChoice);
    console.log("computer choice:",compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWin(userWin);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});