// calculator

// for numnbers
function press(num){
    document.getElementById('screen').innerText += num;
}
// backspace
function backspace() {
    let screen = document.getElementById("screen");
    screen.innerText = screen.innerText.slice(0, -1); // last character erase
}

// Clear screen
function clearScreen() {
    document.getElementById("screen").innerText = "";
}

// Calculate expression
function calculate() {
    let screen = document.getElementById("screen");
    screen.innerText = eval(screen.innerText); // evaluate expression
}