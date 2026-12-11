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

let operandOne = "";
let operandTwo = "";
let operator = "";
let result;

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

function showErrorMessage(message, duration = 500) {
    const currentText = displayScreen.textContent;
    displayScreen.textContent = message;

    setTimeout(() => {
        displayScreen.textContent = currentText;
    }, duration);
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
            displayScreen.textContent = "";
            result = "";
            inputStage = "none";
        }
        else if ((displayScreen.textContent).length === 27 && e.target.value != "del"){
            showErrorMessage("Too many characters");
            return;
        }
        else if (inputStage === "none"){
            if (['+','-','*','/','=','del'].includes(e.target.value)) {

            }
            else{
                operandOne = e.target.value;
                inputStage = "opOne";
            }
        }
        else if (inputStage === "opOne"){
            if (e.target.value === "del"){
                let temp = operandOne;
                operandOne = temp.slice(0,-1);
                if(operandOne.length === 0){
                    inputStage = "none";
                    operandOne = "0";
                }
            }
            else if (['+','-','*','/'].includes(e.target.value)) {
                operator = e.target.value;
                inputStage = "operator";
            }
            // This does nothing because a user should not be allowed to type two dots at once
            else if (e.target.value === "." && operandOne.includes(".")){
                
            }
            // User should not be able to equal to anything without a complete expression
            else if (e.target.value === "="){

            }
            else{
                operandOne += e.target.value;
            }
        }
        else if (inputStage === "operator"){
            if (e.target.value === "del"){
                operator = "";
                inputStage = "opOne";
            }
            else if (['+','-','*','/'].includes(e.target.value)) {
                operator = e.target.value;
            }
            // Equal to comes after second operand, operandOne and operator are inadequate
            else if (e.target.value === "="){

            }
            else{
                operandTwo = e.target.value;
                inputStage = "opTwo";
            }
        }
        else if (inputStage === "opTwo") {
            if (e.target.value === "del"){
                let temp = operandTwo;
                operandTwo = temp.slice(0,-1);
                if(operandTwo.length === 0){
                    inputStage = "operator";
                }
            }
            else if (['+','-','*','/'].includes(e.target.value)) {
                if (parseFloat(operandTwo) === 0 && operator === "/"){
                    showErrorMessage("Cannot divide by zero");
                    return;
                }
                else{
                    result = operate(parseFloat(operandOne), parseFloat(operandTwo), operator);
                    inputStage = "operator";
                    operator = e.target.value;
                    operandOne = Number(result.toPrecision(12));
                    operandTwo = "";
                }
            }
            // Allowing two dots in an operand will mess up the functioning of the code
            else if (e.target.value === "." && operandTwo.includes(".")){
                
            }
            else if (e.target.value === "="){
                if (parseFloat(operandTwo) === 0 && operator === "/"){
                    showErrorMessage("Cannot divide by zero");
                    return;
                }
                else{
                    result = operate(parseFloat(operandOne), parseFloat(operandTwo), operator);
                    operandOne = Number(result.toPrecision(12));
                    operator = "";
                    operandTwo = "";
                    inputStage = "opOne";
                }
            }
            else{
                operandTwo += e.target.value;
            }
        }
        
        displayScreen.textContent = operandOne + operator + operandTwo;
    })
})

