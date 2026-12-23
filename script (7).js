// Practical 4: Simple calculator using functions, conditions, event listeners and DOM methods.

const firstInput = document.getElementById("number1");
const secondInput = document.getElementById("number2");
const resultOutput = document.getElementById("result");
const message = document.getElementById("message");
const operationButtons = document.querySelectorAll("[data-operation]");
const clearButton = document.getElementById("clearButton");

// Separate functions for each arithmetic operation.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return null; // Prevent division by zero.
  }
  return a / b;
}

// Read input, validate it, perform the selected operation and update the page.
function calculate(operation) {
  const firstValue = firstInput.value.trim();
  const secondValue = secondInput.value.trim();

  if (firstValue === "" || secondValue === "") {
    resultOutput.textContent = "—";
    message.textContent = "Please enter both numbers.";
    return;
  }

  const a = Number(firstValue);
  const b = Number(secondValue);

  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    resultOutput.textContent = "—";
    message.textContent = "Please enter valid numbers.";
    return;
  }

  let answer;

  if (operation === "add") {
    answer = add(a, b);
  } else if (operation === "subtract") {
    answer = subtract(a, b);
  } else if (operation === "multiply") {
    answer = multiply(a, b);
  } else if (operation === "divide") {
    answer = divide(a, b);
    if (answer === null) {
      resultOutput.textContent = "—";
      message.textContent = "Cannot divide by zero. Enter a non-zero second number.";
      return;
    }
  }

  resultOutput.textContent = Number.isInteger(answer)
    ? String(answer)
    : String(Number(answer.toFixed(8)));
  message.textContent = "Calculation completed successfully.";
}

// addEventListener() handles each operation button click.
operationButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    calculate(button.dataset.operation);
  });
});

clearButton.addEventListener("click", function () {
  firstInput.value = "";
  secondInput.value = "";
  resultOutput.textContent = "—";
  message.textContent = "Calculator cleared. Enter two numbers.";
  firstInput.focus();
});
