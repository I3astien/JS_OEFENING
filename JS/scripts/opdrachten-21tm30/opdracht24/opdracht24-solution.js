/*
FEEDBACK VOOR BAS:

What he did wrong:
- Template literal op regel 32 niet nodig: `${todos[i].tekst}` kan gewoon `todos[i].tekst` zijn
- Oude code uitgecomment (regel 60-64) - normaal mag dat weg
- TodoIdCounter begint op 1 in plaats van 0 (niet fout, maar ongebruikelijk)

Concepts he struggled with:
- Weet wanneer template literals wel/niet nodig zijn

What needs reinforcement in future assignments:
- Template literals alleen gebruiken bij string concatenation
- Code cleanup (uitgecommente code verwijderen)
*/

// Opdracht 24: Todo List met Object Array

let todos = [];
let todoIdCounter = 0;

const inputField = document.getElementById("todo-input");
const button = document.getElementById("add-todo-btn");

button.addEventListener("click", voegTodoToe);

function voegTodoToe() {
  const inputValue = inputField.value;

  if (inputValue.trim() === "") return;

  const todoObject = {
    id: todoIdCounter,
    tekst: inputValue,
  };

  todos.push(todoObject);
  todoIdCounter++;
  inputField.value = "";
  toonAlleTodos();
}

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const tekstP = document.createElement("p");
    tekstP.textContent = todos[i].tekst; // Geen template literal nodig hier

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
