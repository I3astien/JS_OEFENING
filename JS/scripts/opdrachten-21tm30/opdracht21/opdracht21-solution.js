// Opdracht 21: Input Fields en Event Listeners

const button = document.getElementById("add-todo-btn");
const inputField = document.getElementById("todo-input");

button.addEventListener("click", function () {
  const inputValue = inputField.value;

  // Check of input niet leeg is
  if (inputValue.trim() !== '') {
    maakTodoItem(inputValue);
    inputField.value = "";
  }
});

function maakTodoItem(tekst) {
  const output = document.getElementById("output");
  const card = document.createElement("div");
  card.classList.add("todo-card");

  const p = document.createElement("p");
  p.textContent = tekst;

  const verwijderButton = document.createElement("button");
  verwijderButton.textContent = "Verwijder";

  verwijderButton.addEventListener("click", function () {
    card.remove();
  });

  card.appendChild(p);
  card.appendChild(verwijderButton);
  output.appendChild(card);
}

// Feedback op Bas' poging:
// Goed:
// - Event listener correct toegevoegd
// - Input waarde ophalen en doorgeven
// - Input veld leegmaken
// - Card structure correct
// - Class toegevoegd aan card
// - Verwijder button werkt perfect
//
// Verbeterpunten:
// - Geen check of input leeg is - je kunt nu lege todo's toevoegen
// - Moet `if (inputValue.trim() !== '')` gebruiken voor de maakTodoItem aanroep
// - Input field 2x selecteren - beter om 1x bovenaan te selecteren en hergebruiken
// - Variabele naam: p_Tekst is inconsistent - gebruik gewoon p
// - Button variabele naam: verwijderButton is duidelijker dan button (voorkomt verwarring met de add button)
//
// Nieuwe concepten geleerd:
// - Input fields uitlezen met .value
// - Input fields leegmaken met .value = ''
// - Event listeners op dynamisch gemaakte buttons
