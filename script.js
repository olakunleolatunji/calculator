let operandOne = "0";
let operandTwo = "";
let operator = "";
let result;

// This tracks what stage the user is at, whether nothing has been typed or
// if the user is typing the first or second operand, or an operator has been given.
// This value is used to keep track and know where each input will go to.
let inputStage = "none";

// This exists because the stages need to know if operandOne is storing a result or typed input
// Allow input be backspaced, but results cannot
let isOperandOneResult = false;

const OPERATORS = ['+','/','*','-'];
// The operators that can trigger a calculation
const TRIGGER_OPERATORS = ['+','/','*','-','='];
// These are to be ignored if they are clicked before anything else
const IGNORE_OPERATORS = ['+','-','*','/','=','del'];

const ERROR_MSG_DURATION = 500;
const ROUND_PRECISION =  15;
const DISPLAY_LIMIT = 25;

const displayScreen = document.querySelector('.display');
displayScreen.textContent = "0";

const calculatorButtons = document.querySelectorAll('button');

const ALLOWED_KEYS = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', '*', '/', '=',
];

const MAPPED_KEYS = {
    Backspace: "del",
    Enter: "=",
    Escape: "clear"
}

/* This variable is used to manage input while error messages are being displayed
   Before introducing this variable, a bug where users could type in a value during
   the error message was creating a mismtach between the displayed values and the
   actual values.
*/
let isErrorMessageShowing = false;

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

function showErrorMessage(message, duration = ERROR_MSG_DURATION) {
    isErrorMessageShowing = true;
    displayScreen.textContent = message;

    setTimeout(() => {
        isErrorMessageShowing = false;
        // Restore from the current state, not from saved text: saved text can go
        // stale (or be the error message itself) if the message is triggered again.
        updateDisplay();
    }, duration);
}

function updateDisplay(){
    displayScreen.textContent = operandOne + operator + operandTwo;
}

function handleNoneStage(value){
    if (IGNORE_OPERATORS.includes(value)) {

        }
        else{
            operandOne = value;
            inputStage = "opOne";
        }
}

function handleOpOneStage(value){
    if (value === "del"){
        operandOne = operandOne.slice(0,-1);
        if(operandOne.length === 0){
            inputStage = "none";
            operandOne = "0";
        }
    }
    else if (OPERATORS.includes(value)) {
        operator = value;
        inputStage = "operator";
    }
    // This does nothing because a user should not be allowed to type two dots at once
    else if (value === "." && operandOne.includes(".")){
        
    }
    // User should not be able to equal to anything without a complete expression
    else if (value === "="){

    }
    else{
        operandOne += value;
    }
}

function handleOperatorStage(value){
    if (value === "del"){
        operator = "";
        /* If the operator was typed after a result, take us back to the result stage
           to prevent users from deleting the results */
        inputStage = (isOperandOneResult === false) ? "opOne" : "result";
    }
    else if (OPERATORS.includes(value)) {
        operator = value;
    }
    // Equal to comes after second operand, operandOne and operator are inadequate
    else if (value === "="){

    }
    else{
        operandTwo = value;
        inputStage = "opTwo";
    }
}

function handleOpTwoStage(value){
    if (value === "del"){
        operandTwo = operandTwo.slice(0,-1);
        if(operandTwo.length === 0){
            inputStage = "operator";
        }
    }
    else if (OPERATORS.includes(value)) {
        result = operate(parseFloat(operandOne), parseFloat(operandTwo), operator);
        inputStage = "operator";
        operator = value;
        /* Numbers takes out trailing zeros and String prevents errors when other
           functions attempt to use String methods */
        operandOne = String(Number(result.toPrecision(ROUND_PRECISION)));
        isOperandOneResult = true;
        operandTwo = "";
    }
    // Allowing two dots in an operand will mess up the functioning of the code
    else if (value === "." && operandTwo.includes(".")){
        
    }
    else if (value === "="){
        result = operate(parseFloat(operandOne), parseFloat(operandTwo), operator);
        operandOne = String(Number(result.toPrecision(ROUND_PRECISION)));
        isOperandOneResult = true;
        operator = "";
        operandTwo = "";
        inputStage = "result";
    }
    else{
        operandTwo += value;
    }
}

// Without this function, users would get a result, and be able to backspace on
// the result which isn't bad but is funny behaviour for a calculator
// Behaviour: operators continue, digit starts a fresh one, backspace, = and . are ignored
function handleResultStage(value){
    if(OPERATORS.includes(value)){
        operator = value;
        inputStage = "operator";
    }
    else if(['del','=','.'].includes(value)){
        return;
    }
    else{
        operandOne = value;
        inputStage = "opOne";
        isOperandOneResult = false;
    }
}

function clearCalculator(){
    operandOne = "0";
    operandTwo = "";
    operator = "";
    result = "";
    inputStage = "none";
    isOperandOneResult = false;
    updateDisplay();
}

function isAtLimit(){
    return ((displayScreen.textContent).length >= DISPLAY_LIMIT);
}

function isDivisionByZero() {
    return operator === "/" && parseFloat(operandTwo) === 0;
}

function handleInput(value){
    if (isErrorMessageShowing){
        return;
    }
    else if (value === "clear"){
        clearCalculator();
    }
    // Allow del and =, they don't add characters to the display
    else if (isAtLimit() && value !== "del" && value !== "="){
        showErrorMessage("Too many characters");
        return;
    }
    else if (isDivisionByZero() && TRIGGER_OPERATORS.includes(value)) {
        showErrorMessage("Cannot divide by zero");
        return; // This return prevents updateDisplay() from running
    }
    else if (inputStage === "none"){
        handleNoneStage(value);
    }
    else if (inputStage === "opOne"){
        handleOpOneStage(value);
    }
    else if (inputStage === "operator"){
        handleOperatorStage(value);
    }
    else if (inputStage === "opTwo") {
        handleOpTwoStage(value);
    }
    else if (inputStage === "result"){
        handleResultStage(value);
    }
    
    updateDisplay();
}

calculatorButtons.forEach((button) => {
    button.addEventListener(('click'), (e) => {
        handleInput(e.target.value);
    })
})

document.addEventListener('keydown', (e) => {
    // Allow control keys work
    if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
    }

    let value;

    // If the key isn't mapped or allowed as defined above, don't accept it
    if(MAPPED_KEYS[e.key]){
        value = MAPPED_KEYS[e.key];
    }
    else if(ALLOWED_KEYS.includes(e.key)){
        value = e.key
    }
    else{
        return;
    }

    // Prevent keyboard keys from doing what they are inherently designed to do
    // e.g Enter should only work as equals to in this case
    e.preventDefault();

    handleInput(value);
})
