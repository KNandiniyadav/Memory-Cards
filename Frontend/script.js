const card1 = document.querySelectorAll(".card");

for (let card of card1) {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
}
