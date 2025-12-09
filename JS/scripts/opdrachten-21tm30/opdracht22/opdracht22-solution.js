// Feedback op Bas' poging:
//
// Werkt het? Ja.
// Is het correct? Nee.
//
// Problemen:
// 1. Je gebruikt objects met ID's terwijl de opdracht zei: gewoon strings in de array
//    - Je deed: todos.push({ id: todoIdCounter, tekst: inputValue })
//    - Opdracht zei: todos.push(inputValue)
//    - Je maakt het jezelf moeilijker dan nodig
//
// 2. Je gebruikt .findIndex() - dat heb je nog niet geleerd
//    - Je deed: const index = todos.findIndex((t) => t.id === todo.id)
//    - Opdracht zei: gewoon todos.splice(i, 1) met de loop index
//    - Waarom? Omdat je access hebt tot i in de closure
//
// 3. Geen voegTodoToe functie - alles in de event listener
//    - Opdracht vroeg om aparte functie voor leesbaarheid
//
// 4. Variabele namen: p_Tekst, button_Verwijder
//    - Gebruik camelCase: pTekst, buttonVerwijder
//    - Of gewoon: p, button
//
// 5. Je roept toonAlleTodos() nooit aan het einde - de lijst blijft leeg bij page load
//
// Concepten die je moet leren:
// - Closures: je hebt toegang tot i binnen de event listener
// - KISS principle: Keep It Simple, Stupid - maak het niet moeilijker dan nodig
// - Volg de opdracht: als er staat "simpele strings", gebruik dan geen objects

// Opdracht 22: Todo List met Array Storage - ZOALS HET MOEST

let todos = [];

const inputField = document.getElementById("todo-input");
const button = document.getElementById("add-todo-btn");

button.addEventListener("click", voegTodoToe);

function voegTodoToe() {
  const inputValue = inputField.value;

  if (inputValue.trim() === "") return;

  todos.push(inputValue); // Gewoon de string, geen object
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
    p.textContent = todos[i]; // Gewoon de string uit de array

    const button = document.createElement("button");
    button.textContent = "Verwijder";
    button.addEventListener("click", function () {
      todos.splice(i, 1); // Gebruik gewoon i uit de loop (closure)
      toonAlleTodos();
    });

    card.appendChild(p);
    card.appendChild(button);
    output.appendChild(card);
  }
}

toonAlleTodos(); // Start met lege lijst
