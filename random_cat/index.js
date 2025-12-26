const btn = document.getElementById("catBtn");
const img = document.getElementById("catImg");

btn.addEventListener("click", async () => {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search");
    const data = await response.json();

    img.src = data[0].url;
    img.style.display = "block";
  } catch (error) {
    alert("Failed to load cat 😿");
  }
});
