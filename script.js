function add(a,b) {
    return a+b;
}

function subtract(a,b) {
    return a-b;
}

function divide(a,b) {
    return (a/b);
}

function multiply (a,b) {
    return a*b;
}

let operandOne = "0";
let operandTwo;
let operator;

function operate(operandOne, operandTwo, operator) {
    if (operator === '+'){
        return add(operandOne,operandTwo);
    }
    if (operator === '-'){
        return subtract(operandOne,operandTwo);
    }
    if (operator === '/'){
        return divide(operandOne,operandTwo);
    }
    if (operator === '*'){
        return multiply(operandOne,operandTwo);
    }
}

const displayScreen = document.querySelector('.display');
displayScreen.textContent = operandOne;

const calculatorButtons = document.querySelectorAll('button');

calculatorButtons.forEach((button) => {
    button.addEventListener(('click'), (e) => {
        //return e.target.value;
        //console.log(e.target.value);
        operandOne += e.target.value;
        displayScreen.textContent = operandOne.slice(1);
    })
})

