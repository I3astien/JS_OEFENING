// Opdracht 24: Todo List met Object Array
let todos = [];
let todoIdCounter = 1;

const button = document.getElementById("add-todo-btn");
button.addEventListener("click", voegTodoToe);

function voegTodoToe() {
  const inputField = document.getElementById("todo-input");
  if (inputField.value.trim() === "") return;

  const todosObject = {
    id: todoIdCounter,
    tekst: inputField.value,
  };

  todos.push(todosObject);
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
    tekstP.textContent = `${todos[i].tekst}`;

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

// function toonAlleTodos() {
//   for (let i = 0; i < todos.length; i++) {
//     console.log(`${todos[i].id} + ${todos[i].tekst}`);
//   }
// }
