const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value) {
            display.value += value;
        }

        if (action) {
            handleAction(action);
        }
    });
});

function handleAction(action) {
    try {
        switch (action) {
            case "clear":
                display.value = "";
                break;

            case "delete":
                display.value = display.value.slice(0, -1);
                break;

            case "equals":
                display.value = eval(display.value);
                break;

            case "sqrt":
                display.value = Math.sqrt(eval(display.value));
                break;

            case "square":
                display.value = Math.pow(eval(display.value), 2);
                break;

            case "sin":
                display.value = Math.sin(eval(display.value) * Math.PI / 180);
                break;

            case "cos":
                display.value = Math.cos(eval(display.value) * Math.PI / 180);
                break;

            case "tan":
                display.value = Math.tan(eval(display.value) * Math.PI / 180);
                break;
        }
    } catch {
        display.value = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown", e => {
    if (!isNaN(e.key) || "+-*/.".includes(e.key)) {
        display.value += e.key;
    }
    if (e.key === "Enter") {
        handleAction("equals");
    }
    if (e.key === "Backspace") {
        handleAction("delete");
    }
});
