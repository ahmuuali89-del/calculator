const display = document.querySelector(".current");
const previous = document.querySelector(".prev");

let current = "0";
let prev = "";
let operator = null;

// Update screen
function update() {
  display.textContent = current;
  previous.textContent = prev || " ";
}

// Add number or decimal
function appendNumber(num) {
  if (current === "0" && num !== ".") {
    current = num;
  } else {
    if (num === "." && current.includes(".")) return;
    current += num;
  }
  update();
}

// Choose operator
function chooseOperator(op) {
  if (current === "") return;

  if (prev !== "") compute();

  operator = op;
  prev = current + " " + op;
  current = "";
  update();
}

// Compute result
function compute() {
  if (!operator || prev === "") return;

  const a = parseFloat(prev);
  const b = parseFloat(current);

  let result = 0;

  switch (operator) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "×": result = a * b; break;
    case "÷": result = b !== 0 ? a / b : "Error"; break;
  }

  current = String(result);
  prev = "";
  operator = null;
  update();
}

// Clear all
function clearAll() {
  current = "0";
  prev = "";
  operator = null;
  update();
}

// Backspace
function backspace() {
  current = current.slice(0, -1);
  if (current === "") current = "0";
  update();
}

// Percent
function percent() {
  current = String(parseFloat(current) / 100);
  update();
}

// Button click handling
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (!isNaN(value)) appendNumber(value);         // numbers
    else if (value === ".") appendNumber(".");      // decimal
    else if (["+", "−", "×", "÷"].includes(value)) chooseOperator(value);
    else if (value === "=") compute();
    else if (value === "AC") clearAll();
    else if (value === "⌫") backspace();
    else if (value === "%") percent();
  });
});

// Initialize screen
update();
