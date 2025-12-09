// Opdracht 1: Functies en Parameters

function berekenLeeftijd(geboorteJaar) {
  const huidigJaar = 2025;
  return huidigJaar - geboorteJaar;
}

function isVolwassen(leeftijd) {
  return leeftijd >= 18;
}

// Tests
console.log('berekenLeeftijd(2006):', berekenLeeftijd(2006));
console.log('isVolwassen(17):', isVolwassen(17));
console.log('isVolwassen(20):', isVolwassen(20));

// Extra tests
console.log('berekenLeeftijd(1990):', berekenLeeftijd(1990));
console.log('isVolwassen(18):', isVolwassen(18));

// Feedback op Bas' poging:
// - Geen functies gemaakt, alleen variabelen en if-statement
// - Geen parameters gebruikt
// - Geen return statements
// - Niet getest met verschillende waardes
//
// Focus voor volgende opdracht:
// - Function syntax begrijpen
// - Parameters vs argumenten
// - Return values
