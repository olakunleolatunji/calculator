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

let operandOne;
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

// This tracks what stage the user is at, whether nothing has been typed or
// if the user is typing the first or second operand, or an operator has been given.
// This value is used to keep track and know where each input will go to.
let inputStage = "none";

const displayScreen = document.querySelector('.display');
displayScreen.textContent = "0";

const calculatorButtons = document.querySelectorAll('button');

calculatorButtons.forEach((button) => {
    button.addEventListener(('click'), (e) => {
        if (e.target.value === "clear"){
            operandOne = "";
            operandTwo = "";
            operator = "";
            inputStage = "none";
        }
        else if (inputStage === "none"){
            if (['+','-','*','/'].includes(e.target.value)) {
                alert("Digits first!");
            }
            else{
                operandOne = e.target.value;
                inputStage = "opOne";
            }
        }
        else if (inputStage === "opOne"){
            if (['+','-','*','/'].includes(e.target.value)) {
                operator = e.target.value;
                inputStage = "operator";
            }
            else{
                operandOne += e.target.value;
            }
        }
        else if (inputStage === "operator"){
            if (['+','-','*','/'].includes(e.target.value)) {
                operator = e.target.value;
            }
            else{
                operandTwo = e.target.value;
                inputStage = "opTwo";
            }
        }
        else if (inputStage === "opTwo") {
            if (['+','-','*','/'].includes(e.target.value)) {
                // Cal function. set result to OpOne, set mode to Operator
                console.log(890);
            }
            else{
                operandTwo += e.target.value;
            }
        }
        console.log(operandOne + operator + operandTwo);

    })
})

