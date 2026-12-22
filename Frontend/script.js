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
shuffledArray(gameCards12);
console.log(gameCards12);

//creating cards using DOM for front and back
const emptyContainer = document.querySelector("#container");
const counterIncrement = document.querySelector(".count");
const flippedCards = [];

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
