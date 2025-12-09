/*
FEEDBACK VOOR BAS:

What he did wrong:
- Regel 6-7: Haalde element op in plaats van .value
- Regel 9: Gebruikte .attributeStyleMap() dat niet bestaat
- Regel 16-17: Sloeg HTML element op in object in plaats van de waarde
- Regel 22-23: Gebruikte .innerHTML in plaats van .value om input leeg te maken
- Regel 28: Vergat .value om waarde uit input te halen
- Regel 29: .toLowerCase() werkt niet in-place, moet resultaat opslaan
- Regel 33-35: Probeerde .toLowerCase() op een number te gebruiken, moet .toString() eerst
- Regel 53: output niet gedeclareerd in functie scope
- Regel 62: Gebruikte 'todos' in plaats van 'gebruikers'
- Regel 64: .classList.add is functie, niet property (gebruikte =)
- Regel 67: Verkeerde template literal syntax met quotes om "jaar"
- Regel 75-77: card.appendChild stond binnen event listener in plaats van in de loop

Concepts he struggled with:
- Verschil tussen element en .value
- Wanneer .value te gebruiken (input fields) vs .textContent (tonen)
- .toLowerCase() slaat resultaat niet automatisch op
- .toString() nodig om number naar string te converteren
- Scope van variabelen (output moet in functie gedeclareerd)
- .classList.add() is een functie, niet een property
- Template literals syntax

What needs reinforcement in future assignments:
- Element vs .value concept GOED oefenen
- Wanneer welke methods te gebruiken (.value, .textContent, .innerHTML)
- Scope van variabelen
- Basis syntax (functie calls met haakjes)
*/

// Opdracht 27: Gebruikers Lijst met Zoek Functie en OR Operator

let gebruikers = [];
let gebruikerId = 0;

const naamInput = document.getElementById("naam-input");
const leeftijdInput = document.getElementById("leeftijd-input");
const addButton = document.getElementById("add-btn");
const zoekInput = document.getElementById("zoek-input");

addButton.addEventListener("click", voegGebruikerToe);
zoekInput.addEventListener("input", zoekGebruikers);

function voegGebruikerToe() {
  // Haal de WAARDE op, niet het element!
  const naam = naamInput.value;
  const leeftijd = leeftijdInput.value;

  // Check of MINSTENS ÉÉN veld leeg is (OR operator)
  if (naam.trim() === "" || leeftijd === "") {
    alert("Vul beide velden in!");
    return;
  }

  // Maak object met de WAARDEN
  const gebruikerObject = {
    id: gebruikerId,
    naam: naam,
    leeftijd: Number(leeftijd), // Zet string om naar number
  };

  gebruikers.push(gebruikerObject);
  gebruikerId++;

  // Maak input fields leeg met .value
  naamInput.value = "";
  leeftijdInput.value = "";

  toonGebruikers();
}

function zoekGebruikers() {
  // Haal zoekterm op en zet om naar lowercase
  let zoekterm = zoekInput.value;
  zoekterm = zoekterm.toLowerCase(); // Moet opslaan!

  // Declareer output IN deze functie
  const output = document.getElementById("output");
  output.innerHTML = "";

  // Loop door gebruikers
  for (let i = 0; i < gebruikers.length; i++) {
    // Check of naam matched
    const naamMatch = gebruikers[i].naam.toLowerCase().includes(zoekterm);

    // Check of leeftijd matched - moet eerst naar string!
    const leeftijdMatch = gebruikers[i].leeftijd.toString().includes(zoekterm);

    // Als MINSTENS ÉÉN matched (OR operator!)
    if (naamMatch || leeftijdMatch) {
      const card = document.createElement("div");
      card.classList.add("user-card"); // Dit is een FUNCTIE met ()

      const p = document.createElement("p");
      p.textContent = `${gebruikers[i].naam} (${gebruikers[i].leeftijd} jaar)`;

      const verwijderButton = document.createElement("button");
      verwijderButton.textContent = "Verwijder";
      verwijderButton.addEventListener("click", function () {
        gebruikers.splice(i, 1);
        zoekGebruikers(); // Roep zoekGebruikers aan, niet toonGebruikers
      });

      card.appendChild(p);
      card.appendChild(verwijderButton);
      output.appendChild(card);
    }
  }
}

function toonGebruikers() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < gebruikers.length; i++) {
    const card = document.createElement("div");
    card.classList.add("user-card");

    const p = document.createElement("p");
    p.textContent = `${gebruikers[i].naam} (${gebruikers[i].leeftijd} jaar)`;

    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      gebruikers.splice(i, 1);
      toonGebruikers();
    });

    card.appendChild(p);
    card.appendChild(verwijderButton);
    output.appendChild(card);
  }
}

toonGebruikers();
