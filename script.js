function insert(val) {
    console.log(val);
    document.getElementById("screen").value += val;
}

function clearScreen() {
    document.getElementById("screen").value = "";
}

function calculate() {
    const screen = document.getElementById("screen");
    try {
        screen.value = eval(screen.value);
    } catch (error) {
        screen.value = "Error";
        setTimeout(() => clearScreen(), 1500);
    }
}
document.addEventListener("keydown", function(event) {
    const screen = document.getElementById("screen");

    if (
        (event.key >= '0' && event.key <= '9') ||
        event.key === "Backspace" ||
        event.key === "Delete" ||
        event.key === "ArrowLeft" ||
        event.key === "ArrowRight" ||
        event.key === "Tab" ||
        event.key ==="-" ||
        event.key ==="+" ||
        event.key ==="/" ||
        event.key ==="*" ||
        event.key ==="."
    ) {
        return;
    } else if (event.key === "Enter") {
        calculate();
        event.preventDefault();
    } else {
        event.preventDefault();
    }
});
