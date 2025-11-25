import { increment, reset } from "./counter.js";

const countDisplay = document.getElementById("count-display");
const incrementBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");
const form = document.getElementById("name-form");
const input = document.getElementById("name-input");
const message = document.getElementById("form-message");

function updateDisplay(value) {
  countDisplay.textContent = value;
}

incrementBtn.addEventListener("click", () => {
  const newValue = increment();
  updateDisplay(newValue);
});

resetBtn.addEventListener("click", () => {
  const newValue = reset();
  updateDisplay(newValue);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (value.length >= 3) {
    message.textContent = `Welcome, ${value}!`;
    message.style.color = "black";
    input.value = "";
  } else {
    message.textContent = "Input must be at least 3 characters.";
    message.style.color = "red";
  }
});
