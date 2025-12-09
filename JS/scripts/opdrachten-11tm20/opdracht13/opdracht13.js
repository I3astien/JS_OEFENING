// Opdracht 13: DOM Manipulatie - Lijsten Maken

function maakTakenLijst(taken) {
  // Stap 1: Haal de output div op
  const output = document.getElementById("output");

  // Stap 2: Maak een <ul> element
  const ul = document.createElement("ul");

  // Stap 3: Loop door de taken array
  for (let i = 0; i < taken.length; i++) {
    // Maak voor elke taak een <li>
    const li = document.createElement("li");
    li.textContent = taken[i];

    // Voeg de <li> toe aan de <ul>
    ul.appendChild(li);
  }

  // Stap 4: Voeg de <ul> toe aan de output div
  output.appendChild(ul);
}

// Test de functie
maakTakenLijst(["Boodschappen", "Studeren", "Sporten"]);

// ========================================
// Nu is het jouw beurt: maak maakNummerLijst
// ========================================

function maakNummerLijst(getal) {
  const output = document.getElementById("output");

  const ol = document.createElement("ol");

  for (let i = 1; i <= getal; i++) {
    const li = document.createElement("li");
    li.textContent = i;

    ol.appendChild(li);
  }

  output.appendChild(ol);
}
maakNummerLijst(5);
maakNummerLijst(10);
