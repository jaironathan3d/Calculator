const display = document.getElementById("display");

function appendToDisplay(input) {
        display.value += input;
}

function clearDisplay() {
        display.value = "";
}

function calculateResult() {
    try {
    display.value = new Function('return ' + display.value)();
}
    catch (error) {
    display.value = "Error";
    }
}