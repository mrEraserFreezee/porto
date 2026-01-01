const previous = document.getElementById("previous");
const current = document.getElementById("current");
const buttons = document.querySelectorAll(".buttons button");
const themeToggle = document.getElementById("themeToggle");
const historyList = document.getElementById("historyList");

let currentValue = "0";
let previousValue = "";
let operator = null;

// Update display
function updateDisplay() {
    current.textContent = currentValue;
    previous.textContent = previousValue;
}

// Angka
function appendNumber(num) {
    if (num === "." && currentValue.includes(".")) return;
    if (currentValue === "0") currentValue = num;
    else currentValue += num;
}

// Operator
function chooseOperator(op) {
    if (currentValue === "") return;
    if (previousValue !== "") calculate();
    operator = op;
    previousValue = `${currentValue} ${op}`;
    currentValue = "";
}

// Hitung
function calculate() {
    let result;
    const prev = parseFloat(previousValue);
    const curr = parseFloat(currentValue);

    if (isNaN(prev) || isNaN(curr)) return;

    switch (operator) {
        case "+": result = prev + curr; break;
        case "−": result = prev - curr; break;
        case "×": result = prev * curr; break;
        case "÷": result = curr === 0 ? "Error" : prev / curr; break;
        default: return;
    }

    addHistory(`${previousValue} ${currentValue} = ${result}`);
    currentValue = result.toString();
    previousValue = "";
    operator = null;
}

// Scientific
function scientific(func) {
    let num = parseFloat(currentValue);
    if (isNaN(num)) return;

    switch (func) {
        case "sin": currentValue = Math.sin(num).toFixed(6); break;
        case "cos": currentValue = Math.cos(num).toFixed(6); break;
        case "tan": currentValue = Math.tan(num).toFixed(6); break;
        case "√": currentValue = Math.sqrt(num).toString(); break;
        case "x²": currentValue = Math.pow(num, 2).toString(); break;
        case "%": currentValue = (num / 100).toString(); break;
    }
}

// History
function addHistory(text) {
    const li = document.createElement("li");
    li.textContent = text;
    historyList.prepend(li);
}

// Reset
function clearAll() {
    currentValue = "0";
    previousValue = "";
    operator = null;
}

// Button click
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const val = btn.textContent;

        if (!isNaN(val) || val === ".") appendNumber(val);
        else if (["+", "−", "×", "÷"].includes(val)) chooseOperator(val);
        else if (btn.classList.contains("func")) scientific(val);
        else if (val === "=") calculate();
        else if (val === "AC") clearAll();

        updateDisplay();
    });
});

// Keyboard
document.addEventListener("keydown", e => {
    if (!isNaN(e.key) || e.key === ".") appendNumber(e.key);
    if (e.key === "+") chooseOperator("+");
    if (e.key === "-") chooseOperator("−");
    if (e.key === "*") chooseOperator("×");
    if (e.key === "/") chooseOperator("÷");
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") clearAll();

    updateDisplay();
});

// Theme
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

updateDisplay();
