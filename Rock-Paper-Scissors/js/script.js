"use strict";

/* ============ 1. DATA ============ */
// Each move knows which move it beats: this table is the whole rule set.
const MOVES = {
  rock: { label: "Rock", emoji: "✊", beats: "scissors" },
  paper: { label: "Paper", emoji: "✋", beats: "rock" },
  scissors: { label: "Scissors", emoji: "✌️", beats: "paper" },
};
const WINNING_SCORE = 5;
const OUTCOME_TEXT = { win: "you win", lose: "you lose", draw: "draw" };

/* ============ 2. STATE ============ */
const scores = { player: 0, computer: 0 };
let round = 0;
let matchOver = false;

/* ============ 3. DOM ELEMENTS ============ */
const movesContainer = document.getElementById("moves");
const moveButtons = movesContainer.querySelectorAll("button");
const handPlayer = document.getElementById("hand-player");
const handComputer = document.getElementById("hand-computer");
const scorePlayer = document.getElementById("score-player");
const scoreComputer = document.getElementById("score-computer");
const messageBox = document.getElementById("message");
const historyList = document.getElementById("history");
const resetButton = document.getElementById("reset");

/* ============ 4. FUNCTIONS ============ */
// The computer picks one of the three moves with equal probability.
function getComputerMove() {
  const keys = Object.keys(MOVES);
  return keys[Math.floor(Math.random() * keys.length)];
}

// Same move = draw. Otherwise the player wins only if their move beats the computer's.
function getOutcome(playerMove, computerMove) {
  if (playerMove === computerMove) return "draw";
  return MOVES[playerMove].beats === computerMove ? "win" : "lose";
}

function describeRound(outcome, playerMove, computerMove) {
  const p = MOVES[playerMove].label;
  const c = MOVES[computerMove].label;
  if (outcome === "win") return `You win this round: ${p} beats ${c}.`;
  if (outcome === "lose") return `You lose this round: ${c} beats ${p}.`;
  return `Draw: you both chose ${p}.`;
}

// Shows an emoji in a hand and replays the CSS "pop" animation.
function showHand(hand, emoji) {
  hand.textContent = emoji;
  hand.classList.remove("pop");
  void hand.offsetWidth; // forces the browser to restart the animation
  hand.classList.add("pop");
}

function updateScores() {
  scorePlayer.textContent = scores.player;
  scoreComputer.textContent = scores.computer;
}

function addToHistory(playerMove, computerMove, outcome) {
  const item = document.createElement("li");
  item.className = outcome;
  item.textContent =
    `Round ${round}: ${MOVES[playerMove].emoji} vs ${MOVES[computerMove].emoji}, ${OUTCOME_TEXT[outcome]}`;
  historyList.prepend(item); // newest round on top
}

// Locks the game and returns the final sentence.
function endMatch() {
  matchOver = true;
  moveButtons.forEach((button) => { button.disabled = true; });
  return scores.player > scores.computer
    ? `You win the match ${scores.player} to ${scores.computer}!`
    : `The computer wins the match ${scores.computer} to ${scores.player}.`;
}

function play(playerMove) {
  if (matchOver) return;

  round++;
  const computerMove = getComputerMove();
  const outcome = getOutcome(playerMove, computerMove);

  if (outcome === "win") scores.player++;
  if (outcome === "lose") scores.computer++;

  showHand(handPlayer, MOVES[playerMove].emoji);
  showHand(handComputer, MOVES[computerMove].emoji);
  updateScores();
  addToHistory(playerMove, computerMove, outcome);

  let text = describeRound(outcome, playerMove, computerMove);
  if (scores.player === WINNING_SCORE || scores.computer === WINNING_SCORE) {
    text += " " + endMatch();
  }
  messageBox.textContent = text;
}

function resetGame() {
  scores.player = 0;
  scores.computer = 0;
  round = 0;
  matchOver = false;
  historyList.replaceChildren();
  updateScores();
  handPlayer.textContent = "❔";
  handComputer.textContent = "❔";
  moveButtons.forEach((button) => { button.disabled = false; });
  messageBox.textContent = "Pick your move.";
}

/* ============ 5. EVENTS ============ */
// One listener on the container handles the three buttons (event delegation).
movesContainer.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-move]");
  if (button) play(button.dataset.move);
});
resetButton.addEventListener("click", resetGame);
