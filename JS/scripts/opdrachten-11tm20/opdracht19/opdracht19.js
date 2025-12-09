// Opdracht 19: Event Listeners met Multiple Cards
function maakNotitieCard(arr) {
  const targetDiv = document.getElementById("output");

  for (let i = 0; i < arr.length; i++) {
    const div = document.createElement("div");
    div.className = "notitie-card";

    const h3 = document.createElement("h3");
    h3.textContent = arr[i].titel;
    const p = document.createElement("p");
    p.textContent = arr[i].tekst;

    const button = document.createElement("button");
    button.textContent = "Verwijder Notitie";
    button.addEventListener("click", function () {
      div.remove();
    });

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(button);

    targetDiv.appendChild(div);
  }
}
maakNotitieCard([
  {
    titel: "Test1",
    tekst: "Deze tekst is om te leren",
  },
  {
    titel: "Test2",
    tekst: "Deze tekst is om te leren",
  },
  {
    titel: "Test3",
    tekst: "Deze tekst is om te leren",
  },
]);

function maakCollapsibleCard(arr) {
  const targetDiv = document.getElementById("output");

  for (let i = 0; i < arr.length; i++) {
    const div = document.createElement("div");
    div.className = "collapsible-card";

    const h3 = document.createElement("h3");
    h3.textContent = arr[i].titel;
    const p = document.createElement("p");
    p.textContent = arr[i].tekst;

    const button = document.createElement("button");
    button.textContent = "Collapse Card";
    button.addEventListener("click", function () {
      if (p.style.display === "none") {
        p.style.display = "block";
        button.textContent = "Collapse Card";
      } else {
        p.style.display = "none";
        button.textContent = "Expand Card";
      }
    });

    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(button);

    targetDiv.appendChild(div);
  }
}
maakCollapsibleCard([
  {
    titel: "Test1",
    tekst: "Deze tekst is om te leren",
  },
  {
    titel: "Test2",
    tekst: "Deze tekst is om te leren",
  },
  {
    titel: "Test3",
    tekst: "Deze tekst is om te leren",
  },
]);
