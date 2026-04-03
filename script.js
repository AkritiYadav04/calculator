
let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let expression = "";

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerText;

        if (value === "AC") {
            expression = "";
        } 
        else if (value === "DEL") {
            expression = expression.slice(0, -1);
        } 
        else if (value === "=") {
            try {
                expression = eval(expression).toString();
            } catch {
                expression = "Error";
            }
        } 
        else {
            expression += value;
        }

        display.value = expression;
    });
});