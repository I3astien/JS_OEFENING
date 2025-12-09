// Opdracht 9: Regex Validatie en Extractie

function isGeldigEmail(str) {
  return /@.+\..+/.test(str);
}

function haalGetallenUit(str) {
  return str.match(/\d+/g) || [];
}

function vervangNummers(str) {
  return str.replace(/\d/g, '*');
}

function telVocalen(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

// Tests
console.log('isGeldigEmail("test@example.com"):', isGeldigEmail("test@example.com"));
console.log('isGeldigEmail("testexample.com"):', isGeldigEmail("testexample.com"));
console.log('isGeldigEmail("test@com"):', isGeldigEmail("test@com"));

console.log('haalGetallenUit("Ik heb 3 appels en 12 peren"):', haalGetallenUit("Ik heb 3 appels en 12 peren"));
console.log('haalGetallenUit("Geen getallen hier"):', haalGetallenUit("Geen getallen hier"));

console.log('vervangNummers("Mijn nummer is 06-12345678"):', vervangNummers("Mijn nummer is 06-12345678"));
console.log('vervangNummers("Test123"):', vervangNummers("Test123"));

console.log('telVocalen("Hello World"):', telVocalen("Hello World"));
console.log('telVocalen("xyz"):', telVocalen("xyz"));

// Feedback op Bas' poging:
// Goed:
// - isGeldigEmail regex correct 
// - haalGetallenUit gebruikt /\d+/g correct 
// - vervangNummers is perfect 
//
// Fout:
// - telVocalen doet .join(" ") ipv .length - moet getal returnen
// - telVocalen mist 'i' flag voor hoofdletterongevoelig
// - telVocalen crasht als geen vocalen (null.length)
// - haalGetallenUit crasht als geen getallen (null)
// - Alleen 1 test per functie met dezelfde string
//
// Focus voor volgende opdracht:
// - .match() returned null als niks gevonden - check dit
// - Test variatie en edge cases
// - Regex flags: /pattern/gi (g=global, i=case insensitive)
