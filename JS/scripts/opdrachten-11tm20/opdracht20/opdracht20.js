// Opdracht 20: Function Parameters vs Arrays
function maakUserCard(naam, email, rol) {
  const targetDiv = document.getElementById("output");
  const div = document.createElement("div");

  const h3_Naam = document.createElement("h3");
  h3_Naam.textContent = naam;
  div.appendChild(h3_Naam);

  const p_Naam = document.createElement("p");
  p_Naam.textContent = email;
  div.appendChild(p_Naam);

  const p_Rol = document.createElement("p");
  p_Rol.textContent = rol;
  div.appendChild(p_Rol);

  targetDiv.appendChild(div);
}
maakUserCard("Anna de Vries", "anna@example.com", "Developer");
maakUserCard("Jan Bakker", "jan@example.com", "Designer");
maakUserCard("Lisa Smit", "lisa@example.com", "Manager");

function toonAllUsers(arr) {
  const targetDiv = document.getElementById("output");
  const div = document.createElement("div");

  for (let i = 0; i < arr.length; i++) {
    const h3_Naam = document.createElement("h3");
    h3_Naam.textContent = arr[i].naam;
    div.appendChild(h3_Naam);

    const p_Naam = document.createElement("p");
    p_Naam.textContent = arr[i].email;
    div.appendChild(p_Naam);

    const p_Rol = document.createElement("p");
    p_Rol.textContent = arr[i].rol;
    div.appendChild(p_Rol);

    targetDiv.appendChild(div);
  }
}
toonAllUsers([
  { naam: "Piet Jansen", email: "piet@example.com", rol: "Developer" },
  { naam: "Sara de Jong", email: "sara@example.com", rol: "Designer" },
  { naam: "Tom van Dijk", email: "tom@example.com", rol: "Manager" },
]);
