const emojiEl = document.getElementById("emoji");

const emojis = [
  '😆','😅','🤣','😂','😀','🤑','🤨','🙂','😊','😗',
  '😛','😏','🤥','😴','🥺','😧','😇','😳','🙃','🥴',
  '🧐','🤨','😒','🤔','🤭','🥰','🤐','👀','🤔','🤪',
  '🥲','😃','😁','😬'
];

emojiEl.addEventListener("mouseover", () => {
  const randomIndex = Math.floor(Math.random() * emojis.length);
  emojiEl.textContent = emojis[randomIndex];
  emojiEl.style.filter = "grayscale(0%)";
});

emojiEl.addEventListener("mouseout", () => {
  emojiEl.style.filter = "grayscale(100%)";
});
