// Opdracht 15: DOM Manipulatie - Divs en Classes
function maakKleurBox(kleur) {
  const div = document.createElement("div");
  div.textContent = `Dit is een ${kleur} box`;
  div.className = "color-box";
  div.style.backgroundColor = kleur;
  document.getElementById("test-id7").appendChild(div);
}
maakKleurBox("blue");
maakKleurBox("red");
maakKleurBox("green");

function maakInfoBoxen(arr) {
  const target = document.getElementById("test-id7");
  for (let i = 0; i < arr.length; i++) {
    const div = document.createElement("div");
    div.className = "info-box";

    const h3 = document.createElement("h3");
    h3.textContent = arr[i].titel;
    const p = document.createElement("p");
    p.textContent = arr[i].tekst;

    div.appendChild(h3);
    div.appendChild(p);
    target.appendChild(div);
  }
}

maakInfoBoxen([{ titel: "test", tekst: "dit is een test" }]);
