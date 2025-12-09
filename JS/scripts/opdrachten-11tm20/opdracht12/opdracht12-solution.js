// Opdracht 12: Event Listeners Basis

function maakBerichtKnop() {
  const output = document.getElementById('output');
  const button = document.createElement('button');
  button.textContent = 'Toon bericht';

  button.addEventListener('click', () => {
    const p = document.createElement('p');
    p.textContent = 'Je hebt geklikt!';
    output.appendChild(p);
  });

  output.appendChild(button);
}

function maakTellerKnop() {
  const output = document.getElementById('output');
  const button = document.createElement('button');
  let teller = 0;

  button.textContent = `Klik mij (${teller})`;

  button.addEventListener('click', () => {
    teller++;
    button.textContent = `Klik mij (${teller})`;
  });

  output.appendChild(button);
}

// Roep functies aan
maakBerichtKnop();
maakTellerKnop();

// Feedback op Bas' poging:
// Goed:
// - Event listeners werken correct 
// - Teller functionaliteit perfect 
// - Template literals gebruiken 
// - State concept (variabele buiten event handler) 
//
// Fout:
// - Geen functies gemaakt - button creatie staat los van de functie
// - insertAdjacentHTML ipv createElement + appendChild voor <p>
// - Bericht tekst is " test" ipv "Je hebt geklikt!"
// - Gebruikt test-id4 ipv id="output"
// - Typo: "Klijk" ipv "Klik"
//
// Focus voor volgende opdracht:
// - Functie moet ALLES bevatten (button maken, listener, toevoegen)
// - Gebruik createElement voor alle elementen
