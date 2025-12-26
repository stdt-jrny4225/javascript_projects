const jokeBtn = document.getElementById("jokeBtn");
const jokeDiv = document.getElementById("joke");

jokeBtn.addEventListener("click", async () => {
  try {
    const response = await fetch("https://icanhazdadjoke.com/", {
      headers: {
        Accept: "application/json"
      }
    });

    const data = await response.json();
    jokeDiv.textContent = data.joke;
  } catch (error) {
    jokeDiv.textContent = "Oops! Failed to load joke 😢";
  }
});
