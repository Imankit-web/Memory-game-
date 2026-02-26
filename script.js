let gridsize = document.querySelector("#grid-size");
let buttoncontainer = document.querySelector(".button-container");
let resetbtn = document.querySelector(".resetbtn");
let movesDisplay = document.querySelector("#moves");
let timerDisplay = document.querySelector("#timer");

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let seconds = 0;
let timerInterval = null;

const emojis = [
  "🍎","🍌","🍇","🍉","🍒","🥝",
  "🍍","🥥","🍑","🍓","🥕","🌽",
  "🍔","🍕","🍩","🍪","🎮","⚽"
];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

const createGame = () => {
  let size = parseInt(gridsize.value);

  if (!size || size % 2 !== 0) {
    alert("Please choose even numbers like 4, 16, 36");
    return;
  }

  // Reset everything
  buttoncontainer.innerHTML = "";
  moves = 0;
  seconds = 0;
  movesDisplay.textContent = 0;
  timerDisplay.textContent = 0;
  clearInterval(timerInterval);
  timerInterval = null;

  let columns = Math.sqrt(size);
  buttoncontainer.style.gridTemplateColumns = `repeat(${columns}, 80px)`;

  let selected = emojis.slice(0, size / 2);
  let gameEmojis = shuffle([...selected, ...selected]);

  gameEmojis.forEach((emoji) => {
    let btn = document.createElement("button");
    btn.classList.add("boxes");
    btn.dataset.emoji = emoji;
    btn.addEventListener("click", flipCard);
    buttoncontainer.appendChild(btn);
  });
};

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  // 🔥 START TIMER (only once)
  if (!timerInterval) {
    timerInterval = setInterval(() => {
      seconds++;
      timerDisplay.textContent = seconds;
    }, 1000);
  }

  this.textContent = this.dataset.emoji;
  this.style.backgroundColor = "#ffffff";

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;

  // 🔥 MOVE COUNTER
  moves++;
  movesDisplay.textContent = moves;

  lockBoard = true;

  checkMatch();
}

function checkMatch() {
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    resetTurn();
    checkWin();
  } else {
    setTimeout(() => {
      firstCard.textContent = "";
      secondCard.textContent = "";
      firstCard.style.backgroundColor = "#AFCBFF";
      secondCard.style.backgroundColor = "#AFCBFF";
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function checkWin() {
  let allCards = document.querySelectorAll(".boxes");
  let won = [...allCards].every(card => card.textContent !== "");

  if (won) {
    clearInterval(timerInterval); // 🛑 STOP TIMER

    setTimeout(() => {
      alert(`🎉 You Won in ${moves} moves and ${seconds} seconds!`);
    }, 300);
  }
}

gridsize.addEventListener("change", createGame);

resetbtn.addEventListener("click", () => {
  buttoncontainer.innerHTML = "";
  gridsize.value = "";
  moves = 0;
  seconds = 0;
  movesDisplay.textContent = 0;
  timerDisplay.textContent = 0;
  clearInterval(timerInterval);
  timerInterval = null;
});