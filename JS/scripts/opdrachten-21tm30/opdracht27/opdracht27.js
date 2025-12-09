// Opdracht 27: Gebruikers Lijst met Zoek Functie en OR Operator
let gebruikers = [];
let gebruikerId = 0;

function voegGebruikerToe() {
  const naamValue = document.getElementById("naam-input");
  const leeftijdValue = document.getElementById("leeftijd-input");

  if (naamValue.attributeStyleMap() === "" || leeftijdValue === "") {
    alert("Vul beide velden in!");
    return;
  }

  let gebruikerObject = {
    id: gebruikerId,
    naam: naamValue,
    leeftijd: leeftijdValue,
  };

  gebruikers.push(gebruikerObject);
  gebruikerId++;
  naamValue.innerHTML = "";
  leeftijdValue.innerHTML = "";
  toonGebruikers();
}

function zoekGebruikers() {
  let zoekterm = document.getElementById("zoek-input");
  zoekterm.toLowerCase();

  for (let i = 0; i < gebruikers.length; i++) {
    const naamMatch = gebruikers[i].naam.toLowerCase().includes(zoekterm);
    const leeftijdMatch = gebruikers[i].leeftijd
      .toLowerCase()
      .includes(zoekterm);

    if (naamMatch || leeftijdMatch) {
      const card = document.createElement("div");
      card.classList.add("user-card");

      const p = document.createElement("p");
      p.textContent = `${gebruikers[i].naam} (${gebruikers[i].leeftijd} jaar)`;

      const verwijderButton = document.createElement("button");
      verwijderButton.textContent = "Verwijder";
      verwijderButton.addEventListener("click", function () {
        gebruikers.splice(i, 1);
        zoekGebruikers();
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

  for (let i = 0; i < todos.length; i++) {
    const card = document.createElement("div");
    card.classList.add = "user-card";

    const tekstP = document.createElement("p");
    tekstP.textContent = `${gebruikers[i].naam} ${gebruikers[i].leeftijd} "jaar"`;

    const verwijderButton = document.createElement("button");
    verwijderButton.textContent = "Verwijder";
    verwijderButton.addEventListener("click", function () {
      gebruikers.splice(i, 1);
      toonGebruikers();

      card.appendChild(tekstP);
      card.appendChild(verwijderButton);
      output.appendChild(card);
    });
  }
}
