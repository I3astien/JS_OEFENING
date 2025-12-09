// Opdracht 19: Event Listeners met Multiple Cards

function maakNotitieCard(titel, tekst) {
  const output = document.getElementById('output');
  const card = document.createElement('div');
  card.classList.add('notitie-card');

  const h3 = document.createElement('h3');
  h3.textContent = titel;

  const p = document.createElement('p');
  p.textContent = tekst;

  const button = document.createElement('button');
  button.textContent = 'Verwijder notitie';

  button.addEventListener('click', () => {
    card.remove();
  });

  card.appendChild(h3);
  card.appendChild(p);
  card.appendChild(button);

  output.appendChild(card);
}

function maakCollapsibleCard(titel, inhoud) {
  const output = document.getElementById('output');
  const card = document.createElement('div');
  card.classList.add('collapsible-card');

  const h3 = document.createElement('h3');
  h3.textContent = titel;

  const p = document.createElement('p');
  p.textContent = inhoud;

  const button = document.createElement('button');
  button.textContent = 'Inklappen';

  let isZichtbaar = true;

  button.addEventListener('click', () => {
    isZichtbaar = !isZichtbaar;
    p.style.display = isZichtbaar ? 'block' : 'none';
    button.textContent = isZichtbaar ? 'Inklappen' : 'Uitklappen';
  });

  card.appendChild(h3);
  card.appendChild(p);
  card.appendChild(button);

  output.appendChild(card);
}

// Tests
maakNotitieCard("Boodschappen", "Melk, brood, kaas");
maakNotitieCard("Meeting", "Maandag 10:00 uur standup");
maakNotitieCard("TODO", "Code reviewen voor PR #123");

maakCollapsibleCard("Over ons", "Wij zijn een bedrijf dat software maakt");
maakCollapsibleCard("Contact", "Email: info@example.com");
maakCollapsibleCard("Locatie", "Amsterdam, Nederland");

// Feedback op Bas' poging:
// Goed:
// - Card structure perfect
// - div.remove() verwijdert nu de juiste card
// - Event listeners correct
// - Toggle functionaliteit werkt
// - Class toegevoegd met className
//
// Verbeterpunten:
// - Functie accepteert array en heeft loop erin - moet twee losse parameters accepteren (titel, tekst)
// - Loop moet buiten functie: roep functie meerdere keren aan met verschillende waardes
// - Toggle: gebruik if/else ipv ternary operator met boolean variabele (minder code)
// - Button tekst: "Collapse Card" / "Expand Card" in Engels - opdracht vraagt "Inklappen/Uitklappen"
//
// Het belangrijkste doel (card structure begrijpen) is bereikt.
// Je moet nog leren wanneer je een loop in een functie stopt vs wanneer je de functie meerdere keren aanroept.
