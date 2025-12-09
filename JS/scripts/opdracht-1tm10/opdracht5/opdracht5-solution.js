// Opdracht 5: Objects en Properties

function maakPersoon(naam, leeftijd) {
  return {
    naam: naam,
    leeftijd: leeftijd,
    isVolwassen: leeftijd >= 18
  };
}

function verhoogLeeftijd(persoon) {
  return {
    naam: persoon.naam,
    leeftijd: persoon.leeftijd + 1,
    isVolwassen: persoon.leeftijd + 1 >= 18
  };
}

function printPersoon(persoon) {
  const volwassenTekst = persoon.isVolwassen ? "ja" : "nee";
  return `Naam: ${persoon.naam}, Leeftijd: ${persoon.leeftijd}, Volwassen: ${volwassenTekst}`;
}

// Tests
const persoon1 = maakPersoon("Jan", 17);
console.log(persoon1);

const persoon2 = maakPersoon("Piet", 25);
console.log(persoon2);

const ouderPersoon = verhoogLeeftijd(persoon1);
console.log(ouderPersoon);

const ouderPersoon2 = verhoogLeeftijd(persoon2);
console.log(ouderPersoon2);

console.log(printPersoon(persoon1));
console.log(printPersoon(persoon2));
console.log(printPersoon(ouderPersoon));

// Feedback op Bas' poging:
// Grote problemen:
// - Je hebt alles met ARRAYS gedaan, niet met OBJECTS
// - maakPersoon accepteert array ipv twee losse parameters (naam, leeftijd)
// - verhoogLeeftijd accepteert array en returned array - moet object in, object uit
// - printPersoon accepteert array, returned array - moet object in, string uit
// - printPersoon gebruikt "true/false" ipv "ja/nee"
//
// Focus voor volgende opdracht:
// - Verschil tussen array [a, b] en object { key: value }
// - Object properties lezen met object.propertyName
// - Ternary operator (? :) voor ja/nee
