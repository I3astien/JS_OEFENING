// Opdracht 7: Arrays van Objects

function maakKlasLijst(arr) {
  const klasLijst = [];

  for (let i = 0; i < arr.length; i++) {
    const cijfer = Math.round(Math.random() * 100) / 10;
    const geslaagd = cijfer >= 5.5;

    klasLijst.push({
      naam: arr[i],
      cijfer: cijfer,
      geslaagd: geslaagd,
    });
  }
  return klasLijst;
}

function telGeslaagden(lijst) {
  let aantalGeslaagden = 0;

  for (let i = 0; i < lijst.length; i++) {
    if (lijst[i].geslaagd === true) {
      aantalGeslaagden++;
    }
  }
  return aantalGeslaagden;
}

function filterGeslaagden(lijst) {
  let geslaagden = [];
  for (let i = 0; i < lijst.length; i++) {
    if (lijst[i].geslaagd === true) {
      geslaagden.push(lijst[i]);
    }
  }
  return geslaagden;
}

function printKlasInfo(namen) {
  const lijst = maakKlasLijst(namen);
  console.log("Klassenlijst:");
  console.log(lijst);
  console.log("Geslaagd:", telGeslaagden(lijst));
  console.log("Geslaagden:", filterGeslaagden(lijst));
  console.log("");
}

printKlasInfo(["Bas", "Dirk", "Piet"]);
printKlasInfo(["Anna", "Bob", "Charlie"]);
