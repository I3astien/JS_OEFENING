// Opdracht 11: DOM Manipulatie Basis

function toonBericht(tekst) {
  const output = document.getElementById('output');
  const p = document.createElement('p');
  p.textContent = tekst;
  output.appendChild(p);
}

function maakLijst(items) {
  const output = document.getElementById('output');
  const ul = document.createElement('ul');

  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    ul.appendChild(li);
  });

  output.appendChild(ul);
}

function wisAlles() {
  const output = document.getElementById('output');
  output.innerHTML = '';
}

function maakKnop(label) {
  const output = document.getElementById('output');
  const button = document.createElement('button');
  button.textContent = label;
  output.appendChild(button);
}

// Tests
toonBericht("Hallo wereld");
toonBericht("Dit is een tweede bericht");

maakLijst(["Appel", "Peer", "Banaan"]);

maakKnop("Klik hier");
maakKnop("Nog een knop");

// wisAlles(); // Uncomment om alles te wissen

// Feedback op Bas' poging:
// Goed:
// - maakLijst is correct 
// - Script gelinkt in HTML 
//
// Fout:
// - Je hebt 3 verschillende divs (test-id1, test-id2, test-id3) ipv 1 output div
// - toonBericht gebruikt innerHTML ipv createElement('p')
// - maakKnop gebruikt innerHTML ipv createElement('button')
// - Je geeft HTML strings mee ("<p>...</p>") ipv plain text
// - wisAlles wist alleen test-id1, niet de hele output div
//
// Focus voor volgende opdracht:
// - Opdracht zegt: 1 div id="output" - alles gaat daarheen
// - Gebruik createElement() voor alle elementen
// - Functies krijgen data (text), niet HTML tags
