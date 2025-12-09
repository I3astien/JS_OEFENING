// Opdracht 10: Higher Order Functions

function filterByProperty(array, propertyNaam, waarde) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i][propertyNaam] === waarde) {
      result.push(array[i]);
    }
  }
  return result;
}

function sorteerOpLeeftijd(personen) {
  return [...personen].sort((a, b) => a.leeftijd - b.leeftijd);
}

function mapNamen(personen) {
  return personen.map(persoon => persoon.naam);
}

function vindOudste(personen) {
  let oudste = personen[0];
  for (let i = 1; i < personen.length; i++) {
    if (personen[i].leeftijd > oudste.leeftijd) {
      oudste = personen[i];
    }
  }
  return oudste;
}

// Tests
const users = [
  { naam: "Jan", rol: "admin", leeftijd: 30 },
  { naam: "Piet", rol: "user", leeftijd: 25 },
  { naam: "Klaas", rol: "admin", leeftijd: 40 }
];

const users2 = [
  { naam: "Anna", rol: "user", leeftijd: 35 },
  { naam: "Bob", rol: "admin", leeftijd: 28 }
];

console.log('filterByProperty(users, "rol", "admin"):', filterByProperty(users, "rol", "admin"));
console.log('filterByProperty(users2, "rol", "user"):', filterByProperty(users2, "rol", "user"));

console.log('sorteerOpLeeftijd(users):', sorteerOpLeeftijd(users));
console.log('sorteerOpLeeftijd(users2):', sorteerOpLeeftijd(users2));

console.log('mapNamen(users):', mapNamen(users));
console.log('mapNamen(users2):', mapNamen(users2));

console.log('vindOudste(users):', vindOudste(users));
console.log('vindOudste(users2):', vindOudste(users2));

// Feedback op Bas' poging:
// Goed:
// - mapNamen is perfect 
//
// Fout:
// - filterByProperty heeft hardcoded "rol" en "admin" - moet 3 parameters hebben
// - filterByProperty is niet flexibel/herbruikbaar
// - sorteerOpLeeftijd sorteert aflopend ipv oplopend (b-a ipv a-b)
// - sorteerOpLeeftijd heeft onnodige loop, en muteert originele array
// - vindOudste muteert originele array met .sort()
// - Alleen 1 test per functie
//
// Focus voor volgende opdracht:
// - Parameters: tel ze en gebruik ze allemaal
// - Bracket notation: object[variabele] voor dynamische properties
// - .sort() muteert - gebruik [...array].sort() voor copy
// - a-b = oplopend, b-a = aflopend
