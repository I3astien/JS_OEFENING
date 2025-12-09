/*
FEEDBACK VOOR BAS:

What he did wrong:
- Regel 1: Comment heeft dubbele tekst "Opdracht 26: Todo List met Filter FunctieOpdracht 26: Todo List met Filter Functie"
- Regel 62: Gebruikte eigen logica in plaats van continue statement (maar werkt wel!)

Concepts he struggled with:
- Niets! Alles goed begrepen

What needs reinforcement in future assignments:
- Check op typo's in comments
- Continue statement is nog niet geoefend (maar zijn oplossing is eigenlijk beter)
*/

// Opdracht 26: Todo List met Filter Functie

let todos = [];
let todoIdCounter = 0;
let huidigFilter = "alle";

const inputField = document.getElementById("todo-input");
const button = document.getElementById("add-todo-btn");

button.addEventListener("click", voegTodoToe);

document.getElementById("filter-alle").addEventListener("click", filterAlle);
document.getElementById("filter-laag").addEventListener("click", filterLaag);
document
  .getElementById("filter-normaal")
  .addEventListener("click", filterNormaal);
document.getElementById("filter-hoog").addEventListener("click", filterHoog);

function voegTodoToe() {
  const inputValue = inputField.value;
  const priority = document.getElementById("priority-select").value;

  if (inputValue.trim() === "") return;

  const todoObject = {
    id: todoIdCounter,
    tekst: inputValue,
    prioriteit: priority.toLowerCase(),
    datum: new Date().toLocaleDateString("nl-NL"),
  };

  todos.push(todoObject);
  todoIdCounter++;
  inputField.value = "";
  toonAlleTodos();
}

function filterAlle() {
  huidigFilter = "alle";
  toonAlleTodos();
}

function filterLaag() {
  huidigFilter = "laag";
  toonAlleTodos();
}

function filterNormaal() {
  huidigFilter = "normaal";
  toonAlleTodos();
}

function filterHoog() {
  huidigFilter = "hoog";
  toonAlleTodos();
}

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    if (huidigFilter !== "alle" && todos[i].prioriteit !== huidigFilter) {
      continue;
    }

    const card = document.createElement("div");
    card.classList.add("todo-card", `priority-${todos[i].prioriteit}`);

    const tekstP = document.createElement("p");
    tekstP.textContent = `${todos[i].tekst} (${todos[i].prioriteit}) - ${todos[i].datum}`;

    const bewerkButton = document.createElement("button");
    bewerkButton.textContent = "Bewerk";
    bewerkButton.addEventListener("click", function () {
      const nieuweTekst = prompt("Bewerk je todo:", todos[i].tekst);

      if (nieuweTekst !== null && nieuweTekst.trim() !== "") {
        todos[i].tekst = nieuweTekst;
        toonAlleTodos();
      }
    });

    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      todos.splice(i, 1);
      toonAlleTodos();
    });

    card.appendChild(tekstP);
    card.appendChild(bewerkButton);
    card.appendChild(verwijderButton);
    output.appendChild(card);
  }
}

toonAlleTodos();
