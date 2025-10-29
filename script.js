// Prompt for user's full name
let fullName = prompt("Enter your full name:");

// Function to determine greeting based on time
function getGreeting() {
    const now = new Date();
    const hour = now.getHours();

    if (hour >= 0 && hour < 12) {
        return "Good morning";
    } else if (hour >= 12 && hour < 16) {
        return "Good afternoon";
    } else if (hour >= 16 && hour < 19) {
        return "Good evening";
    } else {
        return "Good night";
    }
}

// Display greeting with name
let greetingText = `${getGreeting()}, ${fullName || "Guest"} 👋`;
document.getElementById("greeting").textContent = greetingText;

// Clock display update
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString();
    document.getElementById("clock").textContent = `Time: ${time}`;
}
setInterval(updateClock, 1000);
updateClock();

// Calculator logic
let display = document.getElementById("calc-display");
let currentInput = "";

function appendToDisplay(value) {
    if (currentInput === "0" && value !== ".") {
        currentInput = value;
    } else {
        currentInput += value;
    }
    display.textContent = currentInput;
}

function clearDisplay() {
    currentInput = "";
    display.textContent = "0";
}

function deleteChar() {
    currentInput = currentInput.slice(0, -1);
    display.textContent = currentInput || "0";
}

function calculateResult() {
    try {
        currentInput = eval(currentInput).toString();
        display.textContent = currentInput;
    } catch (error) {
        display.textContent = "Error";
        currentInput = "";
    }
}
