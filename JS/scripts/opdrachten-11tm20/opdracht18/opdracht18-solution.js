// Opdracht 18: Event Listeners met Buttons

function maakVerwijderKnop(tekst) {
  const output = document.getElementById('output');
  const card = document.createElement('div');

  const p = document.createElement('p');
  p.textContent = tekst;

  const button = document.createElement('button');
  button.textContent = 'Verwijder';

  button.addEventListener('click', () => {
    card.remove();
  });

  card.appendChild(p);
  card.appendChild(button);
  output.appendChild(card);
}

function maakToggleKnop(tekst) {
  const output = document.getElementById('output');
  const card = document.createElement('div');

  const p = document.createElement('p');
  p.textContent = tekst;

  const button = document.createElement('button');
  button.textContent = 'Toon/Verberg';

  let isZichtbaar = true;

  button.addEventListener('click', () => {
    isZichtbaar = !isZichtbaar;
    p.style.display = isZichtbaar ? 'block' : 'none';
  });

  card.appendChild(p);
  card.appendChild(button);
  output.appendChild(card);
}

// Tests
maakVerwijderKnop("Dit is tekst 1");
maakVerwijderKnop("Dit is tekst 2");

maakToggleKnop("Togglebare tekst 1");
maakToggleKnop("Togglebare tekst 2");

// Feedback op Bas' poging:
// Goed:
// - Event listeners correct toegevoegd 
// - maakToggleKnop is perfect 
// - Toggle state, display wijzigen, button tekst aanpassen 
// - Ternary operator gebruikt 
//
// Verbeterpunten:
// - maakVerwijderKnop verwijdert hele targetDiv ipv alleen de card
// - Geen card structuur - p en button los toegevoegd
// - Moet card div maken, p en button toevoegen aan card, dan card.remove()
// - Alleen 1 test per functie ipv 2
// - test-id18 ipv output
