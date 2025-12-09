//  Opdracht 23: Verbeterde Todo List met Edit Functie
const todos = [];
const inputField = document.getElementById("todo-input");

const button = document.getElementById("add-todo-btn");
button.addEventListener("click", voegTodoToe);

function voegTodoToe() {
  if (inputField.value.trim() === "") return;

  todos.push(inputField.value);
  inputField.value = "";
  toonAlleTodos();
}

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const pTekst = document.createElement("p");
    pTekst.textContent = todos[i];

    const buttonBewerk = document.createElement("button");
    buttonBewerk.textContent = "Bewerk";
    buttonBewerk.addEventListener("click", function () {
      const nieuweTekst = prompt("Bewerk je todo", todos[i]);

      if (nieuweTekst !== null && nieuweTekst.trim() !== "") {
        todos[i] = nieuweTekst;
        toonAlleTodos();
      }
    });

    const buttonVerwijder = document.createElement("button");
    buttonVerwijder.textContent = "Verwijder";
    buttonVerwijder.addEventListener("click", function () {
      todos.splice(i, 1);
      toonAlleTodos();
    });

    card.appendChild(pTekst);
    card.appendChild(buttonBewerk);
    card.appendChild(buttonVerwijder);
    output.appendChild(card);
  }
}
toonAlleTodos();
