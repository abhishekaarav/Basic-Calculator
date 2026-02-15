const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");

let currentValue = "0";
let previousValue = "";
let operation = null;
let shouldResetDisplay = false;

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const clearButton = document.querySelector('[data-action="clear"]');
const deleteButton = document.querySelector('[data-action="delete"]');
const equalsButton = document.querySelector('[data-action="equals"]');
const percentButton = document.querySelector('[data-action="percent"]');

numberButtons.forEach((button) => {
  button.addEventListener("click", () => appendNumber(button.dataset.number));
});

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => setOperation(button.dataset.operator));
});

clearButton.addEventListener("click", clear);
deleteButton.addEventListener("click", deleteDigit);
equalsButton.addEventListener("click", calculate);
percentButton.addEventListener("click", applyPercent);

document.addEventListener("keydown", handleKeyboard);

function appendNumber(number) {
  if (currentValue === "0" || shouldResetDisplay) {
    currentValue = number === "." ? "0." : number;
    shouldResetDisplay = false;
  } else {
    if (number === "." && currentValue.includes(".")) return;
    currentValue += number;
  }
  updateDisplay();
}

function setOperation(op) {
  if (operation !== null) calculate();
  previousValue = currentValue;
  operation = op;
  shouldResetDisplay = true;
  updatePreviousDisplay();
}

function calculate() {
  if (operation === null || shouldResetDisplay) return;

  const prev = parseFloat(previousValue);
  const current = parseFloat(currentValue);

  if (isNaN(prev) || isNaN(current)) return;

  let result;
  switch (operation) {
    case "+":
      result = prev + current;
      break;
    case "-":
      result = prev - current;
      break;
    case "*":
      result = prev * current;
      break;
    case "/":
      result = current === 0 ? "Error" : prev / current;
      break;
    default:
      return;
  }

  currentValue = result === "Error" ? "Error" : roundResult(result).toString();
  operation = null;
  previousValue = "";
  shouldResetDisplay = true;
  updateDisplay();
  updatePreviousDisplay();
}

function roundResult(number) {
  return Math.round(number * 100000000) / 100000000;
}

function clear() {
  currentValue = "0";
  previousValue = "";
  operation = null;
  shouldResetDisplay = false;
  updateDisplay();
  updatePreviousDisplay();
}

function deleteDigit() {
  if (currentValue === "0" || currentValue === "Error") return;
  currentValue = currentValue.slice(0, -1);
  if (currentValue === "" || currentValue === "-") currentValue = "0";
  updateDisplay();
}

function applyPercent() {
  const current = parseFloat(currentValue);
  if (isNaN(current)) return;
  currentValue = (current / 100).toString();
  updateDisplay();
}

function updateDisplay() {
  currentDisplay.textContent = currentValue;
}

function updatePreviousDisplay() {
  if (operation) {
    const opSymbol = getOperatorSymbol(operation);
    previousDisplay.textContent = `${previousValue} ${opSymbol}`;
  } else {
    previousDisplay.textContent = "";
  }
}

function getOperatorSymbol(op) {
  switch (op) {
    case "+":
      return "+";
    case "-":
      return "−";
    case "*":
      return "×";
    case "/":
      return "÷";
    default:
      return "";
  }
}

function handleKeyboard(e) {
  if (e.key >= "0" && e.key <= "9") appendNumber(e.key);
  if (e.key === ".") appendNumber(".");
  if (e.key === "+" || e.key === "-" || e.key === "*" || e.key === "/")
    setOperation(e.key);
  if (e.key === "Enter" || e.key === "=") calculate();
  if (e.key === "Escape") clear();
  if (e.key === "Backspace") deleteDigit();
  if (e.key === "%") applyPercent();
}
