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
    return a/b;
}


function operate(operator, a, b) {
    if (operator === '+') return add(a, b);
    if (operator === '-') return subtract(a, b);
    if (operator === '*') return multiply(a, b);
    if (operator === '/') return divide(a, b);
    return "ERROR";
}

function resetVariables() {
    num1 = "", num2 = "", operator = "", resultDisplay = "", result = 0, pointInNum1 = false, pointInNum2 = false;
}


let num1 = "", num2 = "", operator = "", result = 0;
let pointInNum1 = false, pointInNum2 = false;
const operators = ['+', '-', '*', '/'];


const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const display = document.querySelector("#display");

let resultDisplay = "";

numberButtons.forEach(numberButton => {
    numberButton.addEventListener("click", numberClick => {
        const digit = numberClick.currentTarget.textContent;
        if (operator) {
            num2 += digit;
            resultDisplay += digit;
        }
        else {
            num1 += digit;
            resultDisplay += digit;
        }
        display.textContent = resultDisplay;
    })
});

operatorButtons.forEach(operatorButton => {
    operatorButton.addEventListener("click", operatorClick => {
        const character = operatorClick.currentTarget.textContent;
        if (!resultDisplay && character === '-') {
            num1 += character;
            resultDisplay += character;
        }

        else if (num1 && num1 !== '-') {
            if (operators.includes(resultDisplay.at(-1))) {
                resultDisplay = resultDisplay.slice(0, -1);
                operator = "";
            }
            if (!operator) {
                resultDisplay += character;
                operator = character;
            }
            else {
                if (operator === '/' && num2 === '0') {
                    display.textContent = "Sneaky Sneaky? Dividing by zero?";
                    resetVariables();
                    return null;
                }
                else {
                    result = operate(operator, Number(num1), Number(num2));
                    num1 = String(Math.round(result * 100) / 100);
                    num2 = "";
                    resultDisplay = num1 + character;
                    operator = character;
                }
            }
        }
        display.textContent = resultDisplay;
    })
})

const clear = document.querySelector("#clear");
clear.addEventListener("click", event => {
    display.textContent = "";
    resetVariables();
});

const equals = document.querySelector("#equals");
equals.addEventListener("click", event => {
    if (operator && num2) {
        if (operator === '/' && num2 === '0') display.textContent = "Sneaky Sneaky? Dividing by zero?";
        else {
            result = operate(operator, Number(num1), Number(num2));
            display.textContent = Math.round(result * 100) / 100;
        }
    }
    resetVariables();
});

const decimalPoint = document.querySelector("#decimalPoint");
decimalPoint.addEventListener("click", pointClickEvent => {
    const character = '.';
    if (!operator && !pointInNum1) {
        pointInNum1 = true;
        resultDisplay += '.';
        num1 += '.';
        display.textContent = resultDisplay;
    }
    if (operator && !pointInNum2) {
        pointInNum2 = true;
        resultDisplay += '.';
        num2 += '.';
        display.textContent = resultDisplay;
    }
});

const backspace = document.querySelector("#backspace");
backspace.addEventListener("click", backspaceClickEvent => {
    if (resultDisplay) {
        lastCharacter = resultDisplay.at(-1);
        if (resultDisplay.length == 1 && lastCharacter === '-') {
            num1 = "";
        }
        else if (operators.includes(lastCharacter)) {
            operator = "";
        }
        else if (!operator) {
            num1 = num1.slice(0, -1);
        }
        else {
            num2 = num2.slice(0, -1);
        }
        resultDisplay = resultDisplay.slice(0, -1);
    }
    display.textContent = resultDisplay;
});

body = document.querySelector("body");
let clickEvent = new Event("click");
body.addEventListener("keyup", keyUpEvent => {
    key = keyUpEvent.key;
    if (operators.includes(key)) {
        for (let operatorButton of operatorButtons) {
            if (operatorButton.textContent === key) operatorButton.dispatchEvent(clickEvent);
        }
    }
    else {
        for (let numberButton of numberButtons) {
            if (numberButton.textContent === key) numberButton.dispatchEvent(clickEvent);
        }
    }
    if (key === '=' || key === 'Enter') {
        equals.dispatchEvent(clickEvent);
    }
    if (key === '.') {
        decimalPoint.dispatchEvent(clickEvent);
    }
})

body.addEventListener("keydown", keyDownEvent => {
    if (keyDownEvent.key === 'Backspace') {
        backspace.dispatchEvent(clickEvent);
    }
});