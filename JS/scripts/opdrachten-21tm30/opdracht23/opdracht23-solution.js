/*
FEEDBACK VOOR BAS:

What he did wrong:
- Inconsistente naming: pTekst vs buttonBewerk vs buttonVerwijder (geen consistent patroon)
- Beter zou zijn: p, bewerkButton, verwijderButton OF tekstP, bewerkButton, verwijderButton

Concepts he struggled with:
- Naming consistency - hij gebruikt verschillende patronen door elkaar

What needs reinforcement in future assignments:
- Consistente naming conventions (blijf hetzelfde patroon gebruiken)
- Klein puntje: hij vergat eerst toonAlleTodos() aan te roepen aan het einde
*/

// Opdracht 23: Verbeterde Todo List met Edit Functie

const todos = [];
const inputField = document.getElementById("todo-input");
const button = document.getElementById("add-todo-btn");

button.addEventListener("click", voegTodoToe);

function voegTodoToe() {
  const inputValue = inputField.value;

  if (inputValue.trim() === "") return;

  todos.push(inputValue);
  inputField.value = "";
  toonAlleTodos();
}

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const p = document.createElement("p");
    p.textContent = todos[i];

    const bewerkButton = document.createElement("button");
    bewerkButton.textContent = "Bewerk";
    bewerkButton.addEventListener("click", function () {
      const nieuweTekst = prompt("Bewerk je todo:", todos[i]);

      // Check of gebruiker niet op Cancel heeft gedrukt EN of het niet leeg is
      if (nieuweTekst !== null && nieuweTekst.trim() !== "") {
        todos[i] = nieuweTekst;
        toonAlleTodos();
      }
    });

    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      todos.splice(i, 1);
      toonAlleTodos();
    });

    card.appendChild(p);
    card.appendChild(bewerkButton);
    card.appendChild(verwijderButton);
    output.appendChild(card);
  }
}

toonAlleTodos();
