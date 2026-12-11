
let firstNumber = null;
let operator = null;
let startNewNumber = true;

const display = document.getElementById("display");

function addNumber(number) {
    if (startNewNumber) {
        display.value = number === "." ? "0." : number;
        startNewNumber = false;
    } else if (number !== "." || !display.value.includes(".")) {
        display.value += number;
    }
}

function chooseOperator(op) {
    firstNumber = Number(display.value);
    operator = op;
    startNewNumber = true;
}

function calculate() {
    if (operator === null) return;

    let secondNumber = Number(display.value);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                display.value = "Cannot divide by 0";
                operator = null;
                firstNumber = null;
                startNewNumber = true;
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    display.value = String(Number(result.toFixed(8)));
    operator = null;
    firstNumber = null;
    startNewNumber = true;
}

function clearDisplay() {
    display.value = "0";
    firstNumber = null;
    operator = null;
    startNewNumber = true;
}

function deleteLast() {
    if (startNewNumber) return;

    display.value = display.value.length > 1
        ? display.value.slice(0, -1)
        : "0";
}
