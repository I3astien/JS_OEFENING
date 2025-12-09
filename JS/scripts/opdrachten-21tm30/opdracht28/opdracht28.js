// Opdracht 28: Fruit Winkel met Voorraad Teller
let fruitLijst = [];
let fruitId = 0;

const button = document.getElementById("add-btn");
button.addEventListener("click", voegFruitToe);

function voegFruitToe() {
  let fruit = document.getElementById("fruit-input").value.toLowerCase();
  let aantal = Number(document.getElementById("aantal-input").value);

  const oudeWaarschuwing = document.querySelector("#output p");
  if (oudeWaarschuwing) oudeWaarschuwing.remove();

  if (fruit === "" || aantal <= 0) {
    let waarschuwing = document.createElement("p");
    waarschuwing.textContent = "Vul alle velden in!";
    waarschuwing.classList.add("waarschuwing");
    document.getElementById("output").appendChild(waarschuwing);
    return;
  }
  fruitId++;

  let fruitObject = {
    id: fruitId,
    naam: fruit,
    aantal: Number(aantal),
  };

  fruitLijst.push(fruitObject);
  document.getElementById("fruit-input").value = "";
  document.getElementById("aantal-input").value = "";

  toonFruit();
}

function toonFruit() {
  const output = document.getElementById("output");
  output.innerHTML = "";
  let totaal = 0;

  for (let i = 0; i < fruitLijst.length; i++) {
    totaal += fruitLijst[i].aantal;

    const card = document.createElement("div");
    card.classList.add("product-card");

    const cardP = document.createElement("p");
    cardP.textContent = `Aantal: ${fruitLijst[i].aantal}, Naam: ${fruitLijst[i].naam}`;

    card.appendChild(verwijderButton);
    card.appendChild(cardP);
    const cardTotaalP = document.createElement("p");
    cardTotaalP.textContent = `Totale voorraad: ${totaal} stuks`;
    card.appendChild(cardTotaalP);

    output.appendChild(card);

    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      fruitLijst.splice(i, 1);
      toonFruit();
    });
  }
}
