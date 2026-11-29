// Created by Uriel on 2026-11-28

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function getHumanChoice() {
  let input = prompt("Please choose rock, paper, or scissors:").toLowerCase();
  if (input === "r") {
    input = "rock";
  } else if (input === "p") {
    input = "paper";
  } else if (input === "s") {
    input = "scissors";
  }
  return input;
};

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log(`It's a tie! Both chose ${humanChoice}.`);
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    humanScore++;
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    computerScore++;
  }
}

let computerScore = 0;
let humanScore = 0;

function playGame() {
  let roundCount = 1;

  while (roundCount <= 5) {
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();

    playRound(humanChoice, computerChoice);

    roundCount++;
  }

  console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}

playGame();