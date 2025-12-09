// Opdracht 10: Higher Order Functions
function filterByProperty(users) {
  let admins = [];
  for (let i = 0; i < users.length; i++) {
    if (users[i].rol === "admin") {
      admins.push(users[i]);
    }
  }
  return admins;
}

function sorteerOpleeftijd(users) {
  for (let i = 0; i < users.length; i++) {
    users.sort((a, b) => b.leeftijd - a.leeftijd);
  }
  return users;
}

function mapNamen(users) {
  return users.map((user) => user.naam);
}

function vindOudste(users) {
  users.sort((a, b) => b.leeftijd - a.leeftijd);

  let oudsteGebruiker = users[0];
  return oudsteGebruiker;
}

console.log(
  filterByProperty([
    { naam: "Jan", rol: "admin", leeftijd: 30 },
    { naam: "Piet", rol: "user", leeftijd: 25 },
    { naam: "Klaas", rol: "admin", leeftijd: 40 },
  ])
);

console.log(
  sorteerOpleeftijd([
    { naam: "Jan", rol: "admin", leeftijd: 30 },
    { naam: "Piet", rol: "user", leeftijd: 25 },
    { naam: "Klaas", rol: "admin", leeftijd: 40 },
  ])
);

console.log(
  mapNamen([
    { naam: "Jan", rol: "admin", leeftijd: 30 },
    { naam: "Piet", rol: "user", leeftijd: 25 },
    { naam: "Klaas", rol: "admin", leeftijd: 40 },
  ])
);

console.log(
  vindOudste([
    { naam: "Jan", rol: "admin", leeftijd: 30 },
    { naam: "Piet", rol: "user", leeftijd: 25 },
    { naam: "Klaas", rol: "admin", leeftijd: 40 },
  ])
);
