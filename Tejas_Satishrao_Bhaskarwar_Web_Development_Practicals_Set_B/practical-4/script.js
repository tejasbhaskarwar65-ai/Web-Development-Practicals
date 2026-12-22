// Get the number inputs and result element.
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

// Separate functions for each calculation.
function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b === 0) return "Cannot divide by zero";
    return a / b;
}

// Validate inputs before calculating.
function getNumbers() {
    if (num1.value.trim() === "" || num2.value.trim() === "") {
        result.textContent = "Please enter both numbers.";
        return null;
    }
    return [Number(num1.value), Number(num2.value)];
}

function calculate(operation) {
    const values = getNumbers();
    if (values === null) return;
    const [a, b] = values;
    result.textContent = "Result: " + operation(a, b);
}

// Button click events using addEventListener().
document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("subtract").addEventListener("click", () => calculate(subtract));
document.getElementById("multiply").addEventListener("click", () => calculate(multiply));
document.getElementById("divide").addEventListener("click", () => calculate(divide));
