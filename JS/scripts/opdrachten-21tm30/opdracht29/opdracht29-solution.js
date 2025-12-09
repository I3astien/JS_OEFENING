/*
FEEDBACK VOOR BAS:

What he did wrong:
- Regel 55: Schreef "euro" i.p.v. €-teken gebruiken
- Regel 70: Schreef "euro" i.p.v. €-teken gebruiken
- Regel 55 & 70: Gebruikte geen .toFixed(2) voor consistent aantal decimalen

Concepts he struggled with:
- Formatting van prijzen (€-teken en decimalen)

What needs reinforcement in future assignments:
- .toFixed(2) voor getallen met 2 decimalen
- Gebruik van € symbool bij prijzen
*/

// Opdracht 29: Boodschappenlijst met Prijs en Totaal

let boodschappenlijst = [];
let productId = 0;

const button = document.getElementById("add-btn");
button.addEventListener("click", voegProductToe);

function voegProductToe() {
  const product = document.getElementById("product-input").value.trim();
  const prijs = Number(document.getElementById("prijs-input").value);

  // Verwijder oude waarschuwing
  const oudeWaarschuwing = document.querySelector(".waarschuwing");
  if (oudeWaarschuwing) {
    oudeWaarschuwing.remove();
  }

  // Validatie
  if (product === "" || prijs <= 0 || isNaN(prijs)) {
    const waarschuwing = document.createElement("p");
    waarschuwing.textContent = "Vul alle velden correct in!";
    waarschuwing.classList.add("waarschuwing");
    document.getElementById("output").appendChild(waarschuwing);
    return;
  }

  productId++;

  const productObject = {
    id: productId,
    naam: product,
    prijs: prijs,
  };

  boodschappenlijst.push(productObject);

  // Maak inputs leeg
  document.getElementById("product-input").value = "";
  document.getElementById("prijs-input").value = "";

  toonBoodschappenlijst();
}

function toonBoodschappenlijst() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  let totaal = 0;

  // Loop door alle producten
  for (let i = 0; i < boodschappenlijst.length; i++) {
    // Tel prijs op voor totaal
    totaal += boodschappenlijst[i].prijs;

    // Maak card
    const card = document.createElement("div");
    card.classList.add("product-card");

    // Maak paragraph met product info - gebruik €-teken en .toFixed(2)
    const cardP = document.createElement("p");
    cardP.textContent = `${boodschappenlijst[i].naam} - €${boodschappenlijst[i].prijs.toFixed(2)}`;

    // Maak verwijder button
    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      boodschappenlijst.splice(i, 1);
      toonBoodschappenlijst();
    });

    // Append alles
    card.appendChild(cardP);
    card.appendChild(verwijderButton);
    output.appendChild(card);
  }

  // NA de loop: toon totaal ÉÉN keer
  if (boodschappenlijst.length > 0) {
    const totaalP = document.createElement("p");
    totaalP.textContent = `Totaal: €${totaal.toFixed(2)}`;
    totaalP.classList.add("totaal");
    output.appendChild(totaalP);
  }
}
