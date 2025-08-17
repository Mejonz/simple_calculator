function add(num1, num2) {
    return num1 + num2;
};

//console.log(add(3, 5));

function subtract(num1, num2) {
    return num1 - num2;
};

//console.log(subtract(5, 4));

function multiply(num1, num2) {
    return num1 * num2;
};

//console.log(multiply(2, 2));

function divide(num1, num2) {
    return num1 / num2;
};

//console.log(divide(9, 3));

let num1 = "";
let num2 = "";
let operator = "";
let result = "";

function operate(num1, num2, operator) {
    if (operator == "plus") {
        return add(Number(num1), Number(num2));
    }
    else if (operator == "minus") {
        return subtract(Number(num1), Number(num2));
    }
    else if (operator == "times") {
        return multiply(Number(num1), Number(num2));
    }
    else if (operator == "divide") {
        if (num2 == 0) {
            return displayMessage.textContent = "NOOOO!"
        }
        else{
            return divide(Number(num1), Number(num2))
        }
    }
};

//console.log(operate(2, 3, "divide"));

const displayMessage = document.querySelector("#display");
//displayMessage.textContent = 1234;

function clearDisplay() {
    return displayMessage.textContent = "";
};

function resetValues() {
    return num1 = "", num2 = "", operator = "";
};
//resetValues();
//console.log(num1);
//console.log(num2);
//console.log(operator);

const btnNum1 = document.querySelector("#one");
btnNum1.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 1;
        result = "";
    }
    else {
        displayMessage.textContent += 1;
    };
});

const btnNum2 = document.querySelector("#two");
btnNum2.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 2;
        result = "";
    }
    else { displayMessage.textContent += 2}
});

const btnNum3 = document.querySelector("#three");
btnNum3.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 3;
        result = "";
    }
    else { displayMessage.textContent += 3}
});

const btnNum4 = document.querySelector("#four");
btnNum4.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 4;
        result = "";
    }
    else {displayMessage.textContent += 4}
});

const btnNum5 = document.querySelector("#five");
btnNum5.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 5;
        result = "";
    }
    else {displayMessage.textContent += 5}
});

const btnNum6 = document.querySelector("#six");
btnNum6.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 6;
        result = "";
    }
    else {displayMessage.textContent += 6}
});

const btnNum7 = document.querySelector("#seven");
btnNum7.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 7;
        result = "";
    }
    else {displayMessage.textContent += 7}
});

const btnNum8 = document.querySelector("#eight");
btnNum8.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 8;
        result = "";
    }
    else {displayMessage.textContent += 8}
});

const btnNum9 = document.querySelector("#nine");
btnNum9.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 9;
        result = "";
    }
    else {displayMessage.textContent += 9}
});

const btnNum0 = document.querySelector("#zero");
btnNum0.addEventListener("click", () => {
    if (result !="") {
        clearDisplay();
        displayMessage.textContent += 0;
        result = "";
    }
    else {displayMessage.textContent += 0}
});

const btnDot = document.querySelector("#dot");
btnDot.addEventListener("click", () => {
    if (displayMessage.textContent.includes(".")) {
        //do nothing
    }
    else {displayMessage.textContent += "."}
});

function rounding() {
    let findLength = result.toString().length;
    if (findLength > 10) {
        displayMessage.textContent = result.toFixed(5);
    }
    else {displayMessage.textContent = result};   
};

const btnPlus = document.querySelector("#plus");
btnPlus.addEventListener("click", () => {
    if (operator != "") {
        num2 = displayMessage.textContent;
        if (num2 == "") {
            //do nothing
        }
        else if (result != "") {
            //do nothing
        }
        else {
            result = operate(num1, num2, operator);
            rounding();
            resetValues();
            num1 = displayMessage.textContent;
            operator = "plus";
        }
    }

    else {
        num1 = displayMessage.textContent;
        operator = "plus";
        result = "";
        clearDisplay();
    }
});

const btnMinus = document.querySelector("#minus");
btnMinus.addEventListener("click", () => {
    if (operator != "") {
        num2 = displayMessage.textContent;
        if (num2 == "") {
            //do nothing
        }
        else if (result != "") {
            //do nothing
        }
        else {
            result = operate(num1, num2, operator);
            rounding();
            resetValues();
            num1 = displayMessage.textContent;
            operator = "minus";
        }
    }

    else {
        num1 = displayMessage.textContent;
        operator = "minus";
        result = "";
        clearDisplay();
    }
});

const btnTimes = document.querySelector("#times");
btnTimes.addEventListener("click", () => {
     if (operator != "") {
        num2 = displayMessage.textContent;
        if (num2 == "") {
            //do nothing
        }
        else if (result != "") {
            //do nothing
        }
        else {
            result = operate(num1, num2, operator);
            rounding();
            resetValues();
            num1 = displayMessage.textContent;
            operator = "times";
        }
    }

    else {
        num1 = displayMessage.textContent;
        operator = "times";
        result = "";
        clearDisplay();
    }
});

const btnDivide = document.querySelector("#divide");
btnDivide.addEventListener("click", () => {
    if (operator != "") {
        num2 = displayMessage.textContent;
        if (num2 == "") {
            //do nothing
        }
        else if (result != "") {
            //do nothing
        }
        else {
            result = operate(num1, num2, operator);
            rounding();
            resetValues();
            num1 = displayMessage.textContent;
            operator = "divide";
        }
    }

    else {
        num1 = displayMessage.textContent;
        operator = "divide";
        result = "";
        clearDisplay();
    }
});

const btnEqual = document.querySelector("#equal");
btnEqual.addEventListener("click", () => {
    num2 = displayMessage.textContent;
    if (num2 =="") {
        //do nothing
    }
    else {
        result = operate(num1, num2, operator);
        rounding();
        resetValues();
    };
    
    //displayMessage.textContent = operate(num1, num2, operator);
    //operator = "";    
});

const btnClear = document.querySelector("#clear");
btnClear.addEventListener("click", () => {
    clearDisplay();
    resetValues();
    result = "";
});

const btnBackspace = document.querySelector("#backspace");
btnBackspace.addEventListener("click", () => {
    displayMessage.textContent = displayMessage.textContent.slice(0, -1);
});

document.addEventListener('keydown', (e) => {
    if (e.key === '1') {
        if (result !="") {
        clearDisplay();
        displayMessage.textContent += 1;
        result = "";
        }
        else {
            displayMessage.textContent += 1;
        };
    }

    else if (e.key === '2') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 2;
        result = "";
        }
        else {
            displayMessage.textContent += 2;
        }; 
    }

    else if (e.key === '3') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 3;
        result = "";
        }
        else {
            displayMessage.textContent += 3;
        }; 
    }

    else if (e.key === '4') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 4;
        result = "";
        }
        else {
            displayMessage.textContent += 4;
        }; 
    }

    else if (e.key === '5') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 5;
        result = "";
        }
        else {
            displayMessage.textContent += 5;
        }; 
    }

    else if (e.key === '6') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 6;
        result = "";
        }
        else {
            displayMessage.textContent += 6;
        }; 
    }

    else if (e.key === '7') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 7;
        result = "";
        }
        else {
            displayMessage.textContent += 7;
        }; 
    }

    else if (e.key === '8') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 8;
        result = "";
        }
        else {
            displayMessage.textContent += 8;
        }; 
    }

    else if (e.key === '9') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 9;
        result = "";
        }
        else {
            displayMessage.textContent += 9;
        }; 
    }

    else if (e.key === '0') {
       if (result !="") {
        clearDisplay();
        displayMessage.textContent += 0;
        result = "";
        }
        else {
            displayMessage.textContent += 0;
        }; 
    }

    else if (e.key === 'Enter') {
        num2 = displayMessage.textContent;
        if (num2 =="") {
            //do nothing
        }
        else {
            result = operate(num1, num2, operator);
            rounding();
            resetValues();
        };
    }

    else if (e.key === '+') {
        if (operator != "") {
            num2 = displayMessage.textContent;
            if (num2 == "") {
                //do nothing
            }
            else if (result != "") {
                //do nothing
            }
            else {
                result = operate(num1, num2, operator);
                rounding();
                resetValues();
                num1 = displayMessage.textContent;
                operator = "plus";
            }
        }

        else {
            num1 = displayMessage.textContent;
            operator = "plus";
            result = "";
            clearDisplay();
        }
    }

    else if (e.key === '-') {
        if (operator != "") {
            num2 = displayMessage.textContent;
            if (num2 == "") {
                //do nothing
            }
            else if (result != "") {
                //do nothing
            }
            else {
                result = operate(num1, num2, operator);
                rounding();
                resetValues();
                num1 = displayMessage.textContent;
                operator = "minus";
            }
        }

        else {
            num1 = displayMessage.textContent;
            operator = "minus";
            result = "";
            clearDisplay();
        }
    }

    else if (e.key === '*') {
        if (operator != "") {
            num2 = displayMessage.textContent;
            if (num2 == "") {
                //do nothing
            }
            else if (result != "") {
                //do nothing
            }
            else {
                result = operate(num1, num2, operator);
                rounding();
                resetValues();
                num1 = displayMessage.textContent;
                operator = "times";
            }
        }

        else {
            num1 = displayMessage.textContent;
            operator = "times";
            result = "";
            clearDisplay();
        }
    }

    else if (e.key === '/') {
        if (operator != "") {
            num2 = displayMessage.textContent;
            if (num2 == "") {
                //do nothing
            }
            else if (result != "") {
                //do nothing
            }
            else {
                result = operate(num1, num2, operator);
                rounding();
                resetValues();
                num1 = displayMessage.textContent;
                operator = "divide";
            }
        }

        else {
            num1 = displayMessage.textContent;
            operator = "divide";
            result = "";
            clearDisplay();
        }
    }

    else if (e.key === '.') {
        if (displayMessage.textContent.includes(".")) {
            //do nothing
        }
        else {displayMessage.textContent += "."}
    }

    else if (e.key === 'Backspace') {
        displayMessage.textContent = displayMessage.textContent.slice(0, -1);
    }

    else if (e.key === 'Escape') {
        clearDisplay();
        resetValues();
        result = "";
    }
})
