// Sélection des éléments du DOM
var display = document.getElementById("display");
var buttons = document.querySelectorAll(".btn");
var sciButtons = document.querySelectorAll(".sci-btn");
var acBtn = document.getElementById("ac");
var delBtn = document.getElementById("del");
var equalBtn = document.getElementById("equal");
var scienceBtn = document.getElementById("science");
var calculator = document.querySelector(".calculator");
var sciPanel = document.querySelector(".science");
// Ajout d’un caractère au display
function appendValue(value) {
    display.value += value;
}
// Effacer le display
function clearDisplay() {
    display.value = "";
}
// Supprimer le dernier caractère
function deleteLast() {
    display.value = display.value.slice(0, -1);
}
// Calculer l’expression actuelle
function calculate() {
    try {
        display.value = eval(display.value);
    }
    catch (_a) {
        display.value = "Erreur";
    }
}
// Appliquer une fonction scientifique
function applyScience(func) {
    var current = parseFloat(display.value);
    if (isNaN(current))
        return;
    var result;
    switch (func) {
        case "sin":
            result = Math.sin(current);
            break;
        case "cos":
            result = Math.cos(current);
            break;
        case "tan":
            result = Math.tan(current);
            break;
        case "sqrt":
            result = Math.sqrt(current);
            break;
        case "log":
            result = Math.log(current) / Math.LN10;
            break;
        case "exp":
            result = Math.exp(current);
            break;
        default:
            return;
    }
    display.value = result.toString();
}
// Basculer le mode scientifique
function toggleScience() {
    sciPanel.classList.toggle("hidden");
    calculator.classList.toggle("expanded");
}
// Écouteurs
buttons.forEach(function (btn) {
    return btn.addEventListener("click", function () { return appendValue(btn.getAttribute("data-value")); });
});
sciButtons.forEach(function (btn) {
    return btn.addEventListener("click", function () { return applyScience(btn.getAttribute("data-func")); });
});
acBtn.addEventListener("click", clearDisplay);
delBtn.addEventListener("click", deleteLast);
equalBtn.addEventListener("click", calculate);
scienceBtn.addEventListener("click", toggleScience);
