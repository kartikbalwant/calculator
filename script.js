
let display = document.querySelector(".display");
let buttons = document.querySelectorAll(".btns button");

// All button click events
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let value = button.innerText.trim();

        // AC button
        if (button.classList.contains("clear")) {
            display.value = "";
        }

        // DEL button
        else if (button.classList.contains("delete")) {
            display.value = display.value.slice(0, -1);
        }

        // Equal button
        else if (button.classList.contains("equal")) {

            let exp = display.value;

            // Match two numbers and one operator
            let result = exp.match(/^(\d+\.?\d*)([+\-*/%])(\d+\.?\d*)$/);

            if (result) {

                let a = Number(result[1]);
                let operator = result[2];
                let b = Number(result[3]);

                let answer;

                if (operator === "+") {
                    answer = a + b;
                }
                else if (operator === "-") {
                    answer = a - b;
                }
                else if (operator === "*") {
                    answer = a * b;
                }
                else if (operator === "/") {
                    answer = b === 0 ? "Cannot divide by 0" : a / b;
                }
                else if (operator === "%") {
                    answer = a % b;
                }

                display.value = answer;
            }
            else {
                display.value = "Invalid";
            }
        }

        // Normal number, decimal and operator buttons
        else {
            display.value += value;
        }

    });

});
