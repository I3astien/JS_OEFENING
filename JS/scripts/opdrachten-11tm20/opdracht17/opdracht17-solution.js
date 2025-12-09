// Opdracht 17: DOM Manipulatie - Cards met Buttons

function maakProductCard(product) {
  const output = document.getElementById("output");
  const card = document.createElement("div");
  card.classList.add("product-card");

  const h3 = document.createElement("h3");
  h3.textContent = product.naam;
  card.appendChild(h3);

  const prijsParagraaf = document.createElement("p");
  prijsParagraaf.textContent = `�${product.prijs}`;
  card.appendChild(prijsParagraaf);

  const beschrijvingParagraaf = document.createElement("p");
  beschrijvingParagraaf.textContent = product.beschrijving;
  card.appendChild(beschrijvingParagraaf);

  const button = document.createElement("button");
  button.textContent = "Koop nu";
  card.appendChild(button);

  output.appendChild(card);
}

function toonProducten(producten) {
  for (let i = 0; i < producten.length; i++) {
    maakProductCard(producten[i]);
  }
}

// Tests
toonProducten([
  {
    naam: "Laptop",
    prijs: 999,
    beschrijving: "Snelle laptop voor werk en gaming",
  },
  {
    naam: "Muis",
    prijs: 25,
    beschrijving: "Draadloze muis met lange batterijduur",
  },
  {
    naam: "Toetsenbord",
    prijs: 75,
    beschrijving: "Mechanisch toetsenbord met RGB verlichting",
  },
]);

// Feedback op Bas' poging:
// Goed:
// - Helemaal zelf gedaan en het werkt 
// - Alles in ��n functie - werkt prima 
// - Loop door array, maak voor elk product een card 
// - Div, h3, p, button correct gemaakt en toegevoegd
// - Class toegevoegd 
// - Nested elementen correct 
// - Test met 3 producten 
//
// Kleine verbeterpunten:
// - Typo: maakProdcutCard � maakProductCard
// - test-id9 ipv output
// - Alle 3 producten identiek - test met variatie
// - Property namen: productnaam → naam, geen buttonTxt property nodig
// - Prijs: "€1600" hardcoded ipv prijs: 1600 met template literal
