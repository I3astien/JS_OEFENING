// Opdracht 7: Arrays van Objects

function maakKlasLijst(namen) {
  const result = [];
  for (let i = 0; i < namen.length; i++) {
    const cijfer = Math.floor(Math.random() * 10) + 1;
    const geslaagd = cijfer >= 5.5;

    result.push({
      naam: namen[i],
      cijfer: cijfer,
      geslaagd: geslaagd
    });
  }
  return result;
}

function telGeslaagden(studenten) {
  let count = 0;
  for (let i = 0; i < studenten.length; i++) {
    if (studenten[i].geslaagd) {
      count++;
    }
  }
  return count;
}

function filterGeslaagden(studenten) {
  const result = [];
  for (let i = 0; i < studenten.length; i++) {
    if (studenten[i].geslaagd) {
      result.push(studenten[i]);
    }
  }
  return result;
}

// Tests
const klas1 = maakKlasLijst(["Jan", "Piet", "Klaas"]);
console.log(klas1);
console.log('Aantal geslaagd:', telGeslaagden(klas1));
console.log('Geslaagden:', filterGeslaagden(klas1));

const klas2 = maakKlasLijst(["Anna", "Bob", "Charlie", "Diana"]);
console.log(klas2);
console.log('Aantal geslaagd:', telGeslaagden(klas2));
console.log('Geslaagden:', filterGeslaagden(klas2));

// Feedback op Bas' poging:
// Goed:
// - Alle functies correct 
// - maakKlasLijst: loop, maak objects, push 
// - telGeslaagden: tel correct 
// - filterGeslaagden: filter correct 
//
// Kleine verbeteringen:
// - Math.floor(Math.random() * 10) + 1 is simpeler voor 1-10
// - if (geslaagd) ipv if (geslaagd === true)
//
// Bonus: je maakte zelf een helper functie om te testen
