let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user_Score_Para = document.querySelector("#user-score");
const comp_Score_Para = document.querySelector("#comp-score");
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log(userChoice);
    playGame(userChoice);
  });
});

const playGame = (userChoice) => {
  console.log(userChoice);

  // Generate Computer Choice

  const compChoice = genCompChoice();

  console.log(compChoice);

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissor" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    user_Score_Para.innerText = userScore;
    msg.innerText = `You win! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    msg.innerText = `You Lose! ${compChoice} beats ${userChoice}`;
    compScore++;
    comp_Score_Para.innerText = compScore;
    msg.style.backgroundColor = "red";
  }
};

const drawGame = () => {
  msg.innerText = `Match was Draw`;
  msg.style.backgroundColor = "blue";
  console.log("draw");
};

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];

  const randomId = Math.floor(Math.random() * 3);

  return options[randomId];
};
