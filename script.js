const displayElement = document.querySelector(".display");
const buttons = document.querySelectorAll(".button");

let displayValue = "0";
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function updateDisplay() {
  displayElement.textContent = displayValue;
  const decimalButton = document.querySelector('button[value="."]');
  if (decimalButton) {
    decimalButton.disabled = displayValue.includes(".");
  }
}

updateDisplay();

window.addEventListener("keydown", handleKeyboardInput);

// Add click event listeners to the buttons.
buttons.forEach((button) => {
  button.addEventListener("click", () => handleButton(button));
});

function handleKeyboardInput(e) {
  // Find the button corresponding to the key pressed
  const button = document.querySelector(`button[value="${e.key}"]`);
  if (button) {
    e.preventDefault(); // Prevent default browser action for the key
    simulateButtonPress(button);
    handleButton(button);
  } else if (e.key === "Enter") {
    // Specifically handle "Enter" for the equals button
    e.preventDefault();
    const equalsButton = document.querySelector('button[value="="]');
    if (equalsButton) {
      simulateButtonPress(equalsButton);
      handleButton(equalsButton);
    }
  }
}

function simulateButtonPress(button) {
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 100);
}

function handleButton(button) {
  const { value } = button;

  if (value === "Escape") {
    resetCalculator();
  } else if (value === "Backspace") {
    inputBackspace();
  } else if (value === ".") {
    inputDecimal();
  } else if (value === "=") {
    calculate();
  } else if (button.classList.contains("operator")) {
    handleOperator(value);
  } else {
    inputNumber(value);
  }
  updateDisplay();
}

function resetCalculator() {
  displayValue = "0";
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = false;
}

function inputNumber(number) {
  if (waitingForSecondNumber) {
    displayValue = number;
    waitingForSecondNumber = false;
  } else {
    displayValue = displayValue === "0" ? number : displayValue + number;
  }
}

function inputDecimal() {
  if (waitingForSecondNumber) {
    displayValue = "0.";
    waitingForSecondNumber = false;
    return;
  }
  if (!displayValue.includes(".")) {
    displayValue += ".";
  }
}

function inputBackspace() {
  if (waitingForSecondNumber) {
    return; // On a result, do nothing.
  }
  if (displayValue.length > 1) {
    displayValue = displayValue.slice(0, -1);
  } else {
    displayValue = "0";
  }
}

function handleOperator(nextOperator) {
  const inputValue = parseFloat(displayValue);

  if (operator && waitingForSecondNumber) {
    operator = nextOperator;
    return;
  }

  if (firstNumber === null) {
    firstNumber = inputValue;
  } else if (operator) {
    try {
      const result = operate(operator, firstNumber, inputValue);
      displayValue = String(parseFloat(result.toPrecision(12)));
      firstNumber = result;
    } catch (error) {
      showErrorAndReset();
      return;
    }
  }

  waitingForSecondNumber = true;
  operator = nextOperator;
}

function calculate() {
  if (operator === null || waitingForSecondNumber) {
    return;
  }

  const inputValue = parseFloat(displayValue);
  try {
    const result = operate(operator, firstNumber, inputValue);
    displayValue = String(parseFloat(result.toPrecision(12)));
  } catch (error) {
    showErrorAndReset();
    return;
  }

  firstNumber = null;
  operator = null;
  waitingForSecondNumber = true;
}

function showErrorAndReset() {
  displayValue = "Nope. 💀";
  firstNumber = null;
  operator = null;
  waitingForSecondNumber = true;
}
