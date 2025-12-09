const berichtKnop = document.createElement("button");
berichtKnop.textContent = "Toon Bericht";
let bericht = " test";
berichtKnop.addEventListener("click", maakBerichtKnop);

document.getElementById("test-id4").appendChild(berichtKnop);
function maakBerichtKnop() {
  document.getElementById("test-id4").insertAdjacentHTML("beforeend", bericht);
}

const telKnop = document.createElement("button");
let telGetal = 0;

telKnop.textContent = `Klijk mij (${telGetal})`;
telKnop.addEventListener("click", maakTellerKnop);

document.getElementById("test-id4").appendChild(telKnop);

function maakTellerKnop() {
  telGetal++;
  telKnop.textContent = `Klijk mij (${telGetal})`;
}
