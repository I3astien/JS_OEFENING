/*
FEEDBACK VOOR BAS:

What he did wrong:
- Regel 51-52: Gebruikte verwijderButton voordat die bestond (pas regel 59 aangemaakt)
- Regel 53-55: Totaal voorraad in elke card i.p.v. één keer onderaan
- Regel 43: Totaal wordt opgeteld in loop, dus elke card krijgt oplopend totaal
- Logic flow: Eerst moet je element maken, dan pas gebruiken

Concepts he struggled with:
- Scope en volgorde van code (wat moet binnen/buiten loop)
- Wanneer iets één keer vs meerdere keren moet gebeuren
- Logische volgorde: eerst maken, dan gebruiken

What needs reinforcement in future assignments:
- Loop vs buiten loop (wanneer moet iets herhaald worden?)
- Code volgorde (wat moet eerst, wat later)
- Totalen berekenen en tonen (één keer, niet in elke iteratie)
*/

// Opdracht 28: Fruit Winkel met Voorraad Teller

let fruitLijst = [];
let fruitId = 0;

const button = document.getElementById("add-btn");
button.addEventListener("click", voegFruitToe);

function voegFruitToe() {
  const fruit = document.getElementById("fruit-input").value.trim();
  const aantal = Number(document.getElementById("aantal-input").value);

  // Verwijder oude waarschuwing als die er is
  const oudeWaarschuwing = document.querySelector(".waarschuwing");
  if (oudeWaarschuwing) {
    oudeWaarschuwing.remove();
  }

  // Check of input geldig is
  if (fruit === "" || aantal <= 0 || isNaN(aantal)) {
    const waarschuwing = document.createElement("p");
    waarschuwing.textContent = "Vul alle velden correct in!";
    waarschuwing.classList.add("waarschuwing");
    document.getElementById("output").appendChild(waarschuwing);
    return;
  }

  fruitId++;

  const fruitObject = {
    id: fruitId,
    naam: fruit,
    aantal: aantal,
  };

  fruitLijst.push(fruitObject);

  // Maak inputs leeg
  document.getElementById("fruit-input").value = "";
  document.getElementById("aantal-input").value = "";

  toonFruit();
}

function toonFruit() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  let totaal = 0;

  // Loop door alle fruit items
  for (let i = 0; i < fruitLijst.length; i++) {
    // Tel aantal op voor totaal
    totaal += fruitLijst[i].aantal;

    // Maak card
    const card = document.createElement("div");
    card.classList.add("product-card");

    // Maak paragraph met fruit info
    const cardP = document.createElement("p");
    cardP.textContent = `${fruitLijst[i].naam} - ${fruitLijst[i].aantal} stuks`;

    // Maak verwijder button
    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      fruitLijst.splice(i, 1);
      toonFruit();
    });

    // Append alles aan card
    card.appendChild(cardP);
    card.appendChild(verwijderButton);

    // Append card aan output
    output.appendChild(card);
  }

  // Na de loop: toon totaal ÉÉN keer
  if (fruitLijst.length > 0) {
    const totaalP = document.createElement("p");
    totaalP.textContent = `Totale voorraad: ${totaal} stuks`;
    totaalP.classList.add("totaal");
    output.appendChild(totaalP);
  }
}
