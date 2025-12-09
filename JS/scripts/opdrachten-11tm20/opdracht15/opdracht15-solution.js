// Opdracht 15: DOM Manipulatie - Divs en Classes

function maakKleurBox(kleur) {
  const output = document.getElementById('output');
  const div = document.createElement('div');

  div.textContent = `Dit is een ${kleur} box`;
  div.classList.add('color-box');
  div.style.backgroundColor = kleur;

  output.appendChild(div);
}

function maakInfoBoxen(infoArray) {
  const output = document.getElementById('output');

  for (let i = 0; i < infoArray.length; i++) {
    const div = document.createElement('div');

    const h3 = document.createElement('h3');
    h3.textContent = infoArray[i].titel;

    const p = document.createElement('p');
    p.textContent = infoArray[i].tekst;

    div.appendChild(h3);
    div.appendChild(p);

    output.appendChild(div);
  }
}

// Tests
maakKleurBox('lightblue');
maakKleurBox('lightgreen');
maakKleurBox('lightcoral');

maakInfoBoxen([
  { titel: 'Info 1', tekst: 'Dit is de eerste info box' },
  { titel: 'Info 2', tekst: 'Dit is de tweede info box' }
]);

// Feedback op Bas' poging:
// Goed:
// - Nested elementen perfect: h3 en p in div 
// - Object properties correct gelezen 
// - Inline styles correct 
// - Template literals 
// - Multiple appendChild calls 
// - Zelf gedaan 
//
// Verbeterpunten:
// - Gebruikt test-id7 ipv output
// - className werkt, maar classList.add() is moderner
// - Test met meerdere objecten in maakInfoBoxen
