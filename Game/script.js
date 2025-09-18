let userScore = 0;
let compScore = 0;

const userHand = document.querySelector(".user-hand");
const compHand = document.querySelector(".comp-hand");
const userScoreSpan = document.getElementById("user-score");
const compScoreSpan = document.getElementById("comp-score");
const resultP = document.getElementById("result");

const choices = document.querySelectorAll(".choice");

const compChoice = () => {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
};

const handEmoji = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

choices.forEach(button => {
  button.addEventListener("click", () => {
    const userChoice = button.id;
    const computer = compChoice();

    // Reset to rock before shaking
    userHand.textContent = "✊";
    compHand.textContent = "✊";

    userHand.style.setProperty("--rot", "90deg");
    compHand.style.setProperty("--rot", "-90deg");

    userHand.classList.add("shaking");
    compHand.classList.add("shaking");

    // Wait for shake animation
    setTimeout(() => {
      userHand.classList.remove("shaking");
      compHand.classList.remove("shaking");

      // Show final hands
      userHand.textContent = handEmoji[userChoice];
      compHand.textContent = handEmoji[computer];

      userHand.classList.add("reveal");
      compHand.classList.add("reveal");

      setTimeout(() => {
        userHand.classList.remove("reveal");
        compHand.classList.remove("reveal");
      }, 1000);

      // Decide winner
      let resultText = "";
      if (userChoice === computer) {
        resultText = "It's a Draw 🤝";
        resultP.className = "draw result-pop";
      } else if (
        (userChoice === "rock" && computer === "scissors") ||
        (userChoice === "paper" && computer === "rock") ||
        (userChoice === "scissors" && computer === "paper")
      ) {
        userScore++;
        userScoreSpan.textContent = userScore;
        userScoreSpan.classList.add("score-bump");
        setTimeout(() => userScoreSpan.classList.remove("score-bump"), 500);
        resultText = `You Win 🎉 ${userChoice} beats ${computer}`;
        resultP.className = "win result-pop";
      } else {
        compScore++;
        compScoreSpan.textContent = compScore;
        compScoreSpan.classList.add("score-bump");
        setTimeout(() => compScoreSpan.classList.remove("score-bump"), 500);
        resultText = `You Lose 😢 ${computer} beats ${userChoice}`;
        resultP.className = "lose result-pop";
      }

      resultP.textContent = resultText;
    }, 1600);
  });
});
