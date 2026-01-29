const buttons = document.querySelectorAll(".button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const color = button.getAttribute("data-color");
    document.body.style.backgroundColor = color;
  });
});

const randomBtn = document.getElementById("random-btn");

randomBtn.addEventListener("click", () => {
  const randomColor = `rgb(${randomValue()}, ${randomValue()}, ${randomValue()})`;
  document.body.style.backgroundColor = randomColor;
});
function randomValue() {
  return Math.floor(Math.random() * 256);
}