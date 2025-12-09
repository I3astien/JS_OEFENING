// Opdracht 5: Objects en Properties
function maakPersoon(arr) {
  return {
    naam: arr[0],
    leeftijd: arr[1],
    isVolwassen: arr[1] >= 18,
  };
}
console.log("Maak een persoon object:");
console.log(maakPersoon(["Bas", 18]));
console.log(maakPersoon(["Dirk", 21]));
console.log(maakPersoon(["Pap", 63]));

function verhoogLeeftijd(arr) {
  const naam = arr[0];
  const leeftijd = arr[1];
  const nieuweLeeftijd = leeftijd + 1;
  const isVolwassen = nieuweLeeftijd >= 18;

  return [naam, nieuweLeeftijd, isVolwassen];
}
console.log("");
console.log("Verhoog de leeftijd:");
console.log(verhoogLeeftijd(["Bas", 18]));
console.log(verhoogLeeftijd(["Dirk", 21]));
console.log(verhoogLeeftijd(["Pap", 63]));

function printPersoon(arr) {
  const naam = arr[0];
  const leeftijd = arr[1];
  const isVolwassen = leeftijd >= 18;

  return [
    `Mijn naam is ${naam} en ik ben ${leeftijd} jaar oud. Het is dus ${isVolwassen} dat ik volwassen ben.`,
  ];
}
console.log("");
console.log("Voeg dingen toe aan een array:");
console.log(printPersoon(["Bas", 18]));
console.log(printPersoon(["Dirk", 21]));
console.log(printPersoon(["Pap", 63]));
