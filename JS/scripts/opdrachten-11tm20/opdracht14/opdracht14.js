// Opdracht 14: DOM Manipulatie - Paragrafen en Headings
function toonTitel(str) {
  const target = document.getElementById("test-id6");
  const h2 = document.createElement("h2");
  h2.textContent = str;

  target.appendChild(h2);
  return target;
}
toonTitel("Dit is een test");
toonTitel("Dit is een test");
toonTitel("Dit is een test");

function toonParagrafen(arr) {
  const target = document.getElementById("test-id6");

  for (let i = 0; i < arr.length; i++) {
    const p = document.createElement("p");
    p.textContent = arr[i];
    target.appendChild(p);
  }
  return target;
}

toonParagrafen(["Test1", "test2", "test3"]);
