// DOM Element References
const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");

const addBtn = document.getElementById("addBtn");
const subBtn = document.getElementById("subBtn");
const mulBtn = document.getElementById("mulBtn");
const divBtn = document.getElementById("divBtn");

// Separate Calculation Functions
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
        return null; // Prevent division by zero
    }
    return a / b;
}

// Helper to Read and Validate Inputs
function getNumbers() {
    const val1 = num1Input.value.trim();
    const val2 = num2Input.value.trim();

    if (val1 === "" || val2 === "") {
        return null;
    }

    return {
        a: parseFloat(val1),
        b: parseFloat(val2)
    };
}

// Update DOM with Result or Error Message
function displayResult(message, isError = false) {
    resultText.textContent = message;
    if (isError) {
        resultBox.classList.add("error");
    } else {
        resultBox.classList.remove("error");
    }
}

// Event Listeners for Button Clicks
addBtn.addEventListener("click", () => {
    const nums = getNumbers();
    if (!nums) {
        displayResult("Please enter both numbers.", true);
        return;
    }
    const sum = add(nums.a, nums.b);
    displayResult(`${nums.a} + ${nums.b} = ${sum}`);
});

subBtn.addEventListener("click", () => {
    const nums = getNumbers();
    if (!nums) {
        displayResult("Please enter both numbers.", true);
        return;
    }
    const difference = subtract(nums.a, nums.b);
    displayResult(`${nums.a} − ${nums.b} = ${difference}`);
});

mulBtn.addEventListener("click", () => {
    const nums = getNumbers();
    if (!nums) {
        displayResult("Please enter both numbers.", true);
        return;
    }
    const product = multiply(nums.a, nums.b);
    displayResult(`${nums.a} × ${nums.b} = ${product}`);
});

divBtn.addEventListener("click", () => {
    const nums = getNumbers();
    if (!nums) {
        displayResult("Please enter both numbers.", true);
        return;
    }

    const quotient = divide(nums.a, nums.b);
    if (quotient === null) {
        displayResult("Error: Cannot divide by zero.", true);
    } else {
        displayResult(`${nums.a} ÷ ${nums.b} = ${Number(quotient.toFixed(6))}`);
    }
});
