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

let operandOne = 0;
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