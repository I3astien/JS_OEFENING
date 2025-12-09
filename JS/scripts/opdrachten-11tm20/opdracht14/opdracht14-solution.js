// Opdracht 14: DOM Manipulatie - Paragrafen en Headings

function toonTitel(tekst) {
  const output = document.getElementById('output');
  const h2 = document.createElement('h2');
  h2.textContent = tekst;
  output.appendChild(h2);
}

function toonParagrafen(paragrafen) {
  const output = document.getElementById('output');

  for (let i = 0; i < paragrafen.length; i++) {
    const p = document.createElement('p');
    p.textContent = paragrafen[i];
    output.appendChild(p);
  }
}

// Tests
toonTitel("Welkom");
toonParagrafen(["Eerste tekst", "Tweede tekst", "Derde tekst"]);

toonTitel("Hoofdstuk 2");
toonParagrafen(["Nog een paragraaf", "En nog een"]);

// Feedback op Bas' poging:
// Goed:
// - Beide functies werken correct 
// - createElement, textContent, appendChild allemaal correct 
// - Loop door array voor paragrafen 
// - Grotendeels zelf gedaan 
//
// Verbeterpunten:
// - Gebruikt test-id6 ipv output
// - return target is onnodig - functies hoeven niks te returnen
// - Test met verschillende waardes (niet 3x dezelfde titel)
