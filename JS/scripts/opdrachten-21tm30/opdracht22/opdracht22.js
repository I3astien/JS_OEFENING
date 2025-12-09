let todoIdCounter = 0;
let todos = [];

const button = document.getElementById("add-todo-btn");
button.addEventListener("click", function () {
  const inputValue = document.getElementById("todo-input").value;

  if (inputValue.trim() === "") return;

  todoIdCounter++;
  todos.push({
    id: todoIdCounter,
    tekst: inputValue,
  });

  toonAlleTodos();
  document.getElementById("todo-input").value = "";
});

function toonAlleTodos() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    const todo = todos[i];

    const card = document.createElement("div");
    card.className = "todo-card";
    const p_Tekst = document.createElement("p");
    p_Tekst.textContent = todo.tekst;

    const button_Verwijder = document.createElement("button");
    button_Verwijder.textContent = "Verwijder";
    button_Verwijder.addEventListener("click", function () {
      const index = todos.findIndex((t) => t.id === todo.id);
      if (index > -1) {
        todos.splice(index, 1);
        toonAlleTodos();
      }
    });

    card.appendChild(p_Tekst);
    card.appendChild(button_Verwijder);
    output.appendChild(card);
  }
}
