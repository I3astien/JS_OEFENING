// Opdracht 16: DOM Manipulatie - Tabellen
function maakTabelRij(arr, tableHeads) {
  const targetDiv = document.getElementById("test-id8");
  const table = document.createElement("table");

  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  for (let i = 0; i < tableHeads.length; i++) {
    const th = document.createElement("th");
    th.textContent = tableHeads[i];
    headerRow.appendChild(th);
  }

  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  for (let i = 0; i < arr.length; i++) {
    const tr = document.createElement("tr");

    const tdNaam = document.createElement("td");
    tdNaam.textContent = arr[i].naam;
    tr.appendChild(tdNaam);

    const tdLeeftijd = document.createElement("td");
    tdLeeftijd.textContent = arr[i].leeftijd;
    tr.appendChild(tdLeeftijd);

    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  targetDiv.appendChild(table);
}

maakTabelRij(
  [
    {
      naam: "Jan",
      leeftijd: 21,
    },
    {
      naam: "Bas",
      leeftijd: 19,
    },
    {
      naam: "Mam",
      leeftijd: 50,
    },
  ],
  ["Naam", "Leeftijd"]
);
