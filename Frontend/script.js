//initial objects without duplicates
const gameCards = [
  { id: 1, emoji: "😀" },
  { id: 2, emoji: "😍" },
  { id: 3, emoji: "😜" },
  { id: 4, emoji: "😎" },
  { id: 5, emoji: "🤣" },
  { id: 6, emoji: "🙃" },
];

// Initialized empty array to push duplicates
let gameCards12 = [];
for (let symbol of gameCards) {
  gameCards12.push({ id: symbol.id, emoji: symbol.emoji });
  gameCards12.push({ id: symbol.id, emoji: symbol.emoji });
}

//function for shuffling 12 duplicate emoji's
function shuffledArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Function for starting the timer
function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;

    timerDisplay.textContent = `Timer: ${timeLeft} Seconds`;

    // Stop timer when it reaches zero
    if (timeLeft === 0) {
  clearInterval(timerInterval);
  gameOver = true;
  timerDisplay.textContent = "Time is up!";
  }
    }, 1000);
  }

shuffledArray(gameCards12);
console.log(gameCards12);

//creating cards using DOM for front and back
const emptyContainer = document.querySelector("#container");
const counterIncrement = document.querySelector(".count");
const timerDisplay = document.querySelector(".timer");
const resetButton = document.querySelector("#reset");
const flippedCards = [];

// Counter for card clicks
let counter = 0;

// Timer starts at 60 seconds
let timeLeft = 60;
let timerInterval;

// Check if the game is over
let gameOver = false;

for (let i = 0; i < gameCards12.length; i++) {
  const newDiv = document.createElement("div");
  newDiv.classList.add("card");

  const visible = document.createElement("div");
  visible.classList.add("front");
  visible.textContent = "⭐";

  const hidden = document.createElement("div");
  hidden.classList.add("back");
  hidden.textContent = gameCards12[i].emoji;

  emptyContainer.appendChild(newDiv);
  newDiv.appendChild(visible);
  newDiv.appendChild(hidden);

  newDiv.addEventListener("click", () => {

    // Stop the game if time is up
    if (gameOver) {
    return;
    }

    // 1. Don't allow clicking an already flipped card
    if (newDiv.classList.contains("flipped")) {
      return;
    }

    // 2. Don't allow a third card while two are selected
    if (flippedCards.length === 2) {
      return;
    }

    // 3. Flip the card and store its DOM reference
    newDiv.classList.add("flipped");
    flippedCards.push(newDiv);

    // Increase counter when a card is clicked
    counter++;
    counterIncrement.textContent = `Counter: ${counter}`;

    // Start timer when the first card is clicked
    if (counter === 1) {
    startTimer();
    }

    // 4. Check whether two cards have been revealed
    if (flippedCards.length === 2) {
      setTimeout(() => {
        // 5. Flip both cards back
        for (let card of flippedCards) {
          card.classList.remove("flipped");
        }
        // 6. Empty the existing array
        flippedCards.length = 0;
      }, 3000);
    }
  });
}

// Reset the game when the button is clicked
resetButton.addEventListener("click", () => {

  // Stop the timer
  clearInterval(timerInterval);

  // Reset the game variables
  counter = 0;
  timeLeft = 60;
  gameOver = false;

  // Update the counter and timer
  counterIncrement.textContent = "Counter: 0";
  timerDisplay.textContent = "Timer: 60 Seconds";

});
