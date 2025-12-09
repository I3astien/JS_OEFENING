// Opdracht 16: DOM Manipulatie - Tabellen

function maakTabelRij(rij) {
  const tr = document.createElement('tr');

  for (let i = 0; i < rij.length; i++) {
    const td = document.createElement('td');
    td.textContent = rij[i];
    tr.appendChild(td);
  }

  return tr;
}

function maakTabel(data) {
  const output = document.getElementById('output');
  const table = document.createElement('table');

  for (let i = 0; i < data.length; i++) {
    const tr = maakTabelRij(data[i]);
    table.appendChild(tr);
  }

  output.appendChild(table);
}

// Tests
maakTabel([
  ["Naam", "Leeftijd"],
  ["Jan", "25"],
  ["Piet", "30"],
  ["Klaas", "35"]
]);

maakTabel([
  ["Product", "Prijs"],
  ["Laptop", "999"],
  ["Muis", "25"]
]);

// Feedback op Bas' poging:
// Goed:
// - Tabel werkt en toont data 
// - <thead> en <tbody> gebruikt - proper HTML 
// - <th> voor headers 
// - Zelf gedaan 
//
// Verschil met opdracht:
// - Jij accepteert objects [{naam, leeftijd}], opdracht vraagt arrays [["Jan", "25"]]
// - Hardcoded voor naam en leeftijd properties - niet flexibel
// - Functie heet maakTabelRij maar maakt hele tabel
// - test-id8 ipv output
//
// Jouw manier werkt en is zelfs beter gestructureerd met thead/tbody.
