const display = document.getElementById("display");

function insert(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;

        // Replace special functions with Math functions
        expression = expression.replace(/sin\(/g, "Math.sin(");
        expression = expression.replace(/cos\(/g, "Math.cos(");
        expression = expression.replace(/tan\(/g, "Math.tan(");
        expression = expression.replace(/log\(/g, "Math.log10(");
        expression = expression.replace(/√\(/g, "Math.sqrt(");
        expression = expression.replace(/π/g, "Math.PI");
        expression = expression.replace(/e/g, "Math.E");
        expression = expression.replace(/(\d+)\^(\d+)/g, "Math.pow($1,$2)");

        display.value = eval(expression);
    } catch (e) {
        display.value = "Error";
    }
}
