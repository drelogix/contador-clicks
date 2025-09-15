const button = document.getElementById("clickBtn");
const countDisplay = document.getElementById("count");
let count = 0;

button.addEventListener("click", () => {
  count++;
  countDisplay.textContent = count;
});
