// Opdracht 17: DOM Manipulatie - Cards met Buttons
function maakProdcutCard(arr) {
  const targetDiv = document.getElementById("test-id9");

  for (let i = 0; i < arr.length; i++) {
    const productDiv = document.createElement("div");
    productDiv.className = "product-card";

    const h3_productnaam = document.createElement("h3");
    h3_productnaam.textContent = arr[i].productnaam;
    productDiv.appendChild(h3_productnaam);

    const p_prijs = document.createElement("p");
    p_prijs.textContent = arr[i].prijs;
    productDiv.appendChild(p_prijs);

    const p_beschrijving = document.createElement("p");
    p_beschrijving.textContent = arr[i].beschrijving;
    productDiv.appendChild(p_beschrijving);

    const button_buttonTxt = document.createElement("button");
    button_buttonTxt.textContent = arr[i].buttonTxt;
    productDiv.appendChild(button_buttonTxt);

    targetDiv.appendChild(productDiv);
  }
}

maakProdcutCard([
  {
    productnaam: "Laptop",
    prijs: "€1600",
    beschrijving: "Dit is een Laptop",
    buttonTxt: "Koop nu",
  },
  {
    productnaam: "Laptop",
    prijs: "€1600",
    beschrijving: "Dit is een Laptop",
    buttonTxt: "Koop nu",
  },
  {
    productnaam: "Laptop",
    prijs: "€1600",
    beschrijving: "Dit is een Laptop",
    buttonTxt: "Koop nu",
  },
]);
