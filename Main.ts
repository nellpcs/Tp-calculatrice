// Sélection des éléments du DOM
const display = document.getElementById("display") as HTMLInputElement;
const buttons = document.querySelectorAll(".btn");
const sciButtons = document.querySelectorAll(".sci-btn");
const acBtn = document.getElementById("ac") as HTMLButtonElement;
const delBtn = document.getElementById("del") as HTMLButtonElement;
const equalBtn = document.getElementById("equal") as HTMLButtonElement;
const scienceBtn = document.getElementById("science") as HTMLButtonElement;
const calculator = document.querySelector(".calculator") as HTMLElement;
const sciPanel = document.querySelector(".science") as HTMLElement;

// Ajout d’un caractère au display
function appendValue(value: string): void {
  display.value += value;
}

// Effacer le display
function clearDisplay(): void {
  display.value = "";
}

// Supprimer le dernier caractère
function deleteLast(): void {
  display.value = display.value.slice(0, -1);
}

// Calculer l’expression actuelle
function calculate(): void {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Erreur";
  }
}

// Appliquer une fonction scientifique
function applyScience(func: string): void {
  const current = parseFloat(display.value);
  if (isNaN(current)) return;

  let result: number;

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
function toggleScience(): void {
  sciPanel.classList.toggle("hidden");
  calculator.classList.toggle("expanded");
}

// Écouteurs
buttons.forEach((btn) =>
  btn.addEventListener("click", () => appendValue(btn.getAttribute("data-value")!))
);
sciButtons.forEach((btn) =>
  btn.addEventListener("click", () => applyScience(btn.getAttribute("data-func")!))
);
acBtn.addEventListener("click", clearDisplay);
delBtn.addEventListener("click", deleteLast);
equalBtn.addEventListener("click", calculate);
scienceBtn.addEventListener("click", toggleScience);
