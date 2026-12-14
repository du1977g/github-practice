const display = document.getElementById("count");
let count = 0;

function updateCount(value) {
  count = value;
  display.textContent = String(count);
}

document.getElementById("increase").addEventListener("click", () => {
  updateCount(count + 1);
});

document.getElementById("decrease").addEventListener("click", () => {
  updateCount(count - 1);
});

document.getElementById("reset").addEventListener("click", () => {
  updateCount(0);
});
