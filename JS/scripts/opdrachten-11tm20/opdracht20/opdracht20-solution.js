// Opdracht 20: Function Parameters vs Arrays

function maakUserCard(naam, email, rol) {
  const output = document.getElementById("output");
  const card = document.createElement("div");
  card.classList.add("user-card");

  const h3 = document.createElement("h3");
  h3.textContent = naam;

  const pEmail = document.createElement("p");
  pEmail.textContent = email;

  const pRol = document.createElement("p");
  pRol.textContent = rol;

  card.appendChild(h3);
  card.appendChild(pEmail);
  card.appendChild(pRol);

  output.appendChild(card);
}

function toonAllUsers(users) {
  for (let i = 0; i < users.length; i++) {
    maakUserCard(users[i].naam, users[i].email, users[i].rol);
  }
}

// Tests deel 1
maakUserCard("Anna de Vries", "anna@example.com", "Developer");
maakUserCard("Jan Bakker", "jan@example.com", "Designer");
maakUserCard("Lisa Smit", "lisa@example.com", "Manager");

// Tests deel 2
toonAllUsers([
  { naam: "Piet Jansen", email: "piet@example.com", rol: "Developer" },
  { naam: "Sara de Jong", email: "sara@example.com", rol: "Designer" },
  { naam: "Tom van Dijk", email: "tom@example.com", rol: "Manager" }
]);

// Feedback op Bas' poging:
// Goed:
// - Deel 1 perfect
// - Losse parameters accepteren
// - Functie meerdere keren aanroepen
// - Card structure correct
//
// Verbeterpunten:
// - Deel 2: Je hebt alle code van maakUserCard opnieuw geschreven in de loop
// - Moet in plaats daarvan maakUserCard aanroepen: maakUserCard(arr[i].naam, arr[i].email, arr[i].rol)
// - Dit is het hele punt: hergebruik bestaande functies in plaats van code dupliceren
// - Variabele namen: h3_Naam, p_Naam is inconsistent - gebruik h3, pEmail, pRol
// - className ipv classList.add() werkt ook, maar classList.add() is flexibeler voor meerdere classes
//
// Je begrijpt losse parameters vs arrays nu, maar moet nog leren functies te hergebruiken.
