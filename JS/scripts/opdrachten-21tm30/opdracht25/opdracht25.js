// Opdracht 25: Todo List met Prioriteit en Datum
let todos = [];
let todoIdCounter = 0;

const inputField = document.getElementById("todo-input");
const button = document.getElementById("add-todo-btn");

button.addEventListener("click", voegTodoToe);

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

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const card = document.createElement("div");
    card.className = "todo-card";

    card.classList.add(`priority-${todos[i].prioriteit}`);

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
