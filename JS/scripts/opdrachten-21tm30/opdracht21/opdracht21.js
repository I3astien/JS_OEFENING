// Opdracht 21: Input Fields en Event Listeners

const button = document.getElementById("add-todo-btn");

button.addEventListener("click", function () {
  const inputValue = document.getElementById("todo-input").value;
  maakTodoItem(inputValue);
  document.getElementById("todo-input").value = "";
});

function maakTodoItem(tekst) {
  const targetDiv = document.getElementById("output");
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("todo-card");

  const p_Tekst = document.createElement("p");
  p_Tekst.textContent = tekst;

  const button = document.createElement("button");
  button.textContent = "Verwijder";

  cardDiv.appendChild(p_Tekst);
  cardDiv.appendChild(button);

  targetDiv.appendChild(cardDiv);

  button.addEventListener("click", function () {
    cardDiv.remove();
  });
}
