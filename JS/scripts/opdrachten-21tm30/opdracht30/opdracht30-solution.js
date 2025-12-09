/*
FEEDBACK VOOR BAS:

What he did wrong:
- Regel 20: Checkte niet of prioriteit is ingevuld (alleen taak naam)
- Regel 25: Gebruikte .toLowerCase() terwijl dropdown values al correcte capitalisatie hebben
- Regel 26: Voegde datum toe die niet in opdracht stond
- Regel 31: Vergat prioriteit-select leeg te maken na toevoegen
- Regel 55-57: Gebruikte continue (kan wel maar is complexer dan nodig)
- Regel 60: Voegde CSS class toe die niet gevraagd was
- Regel 65-74: Maakte "Bewerk" button die NIET in opdracht stond

Concepts he struggled with:
- Alleen doen wat er gevraagd wordt (niet extra features toevoegen)
- Validatie van ALLE velden, niet alleen één
- Inputs leeg maken (ook dropdown)
- Simpele if-statement vs continue

What needs reinforcement in future assignments:
- Alleen doen wat de opdracht vraagt
- Alle inputs valideren
- Alle inputs leeg maken na toevoegen
- Simpele code schrijven, niet te fancy
*/

// Opdracht 30: Takenlijst met Prioriteit en Filter

let taken = [];
let taakId = 0;
let huidigFilter = "Alles";

const button = document.getElementById("add-btn");
button.addEventListener("click", voegTaakToe);

const filterAlles = document.getElementById("filter-alles");
const filterHoog = document.getElementById("filter-hoog");
const filterLaag = document.getElementById("filter-laag");

filterAlles.addEventListener("click", function () {
  huidigFilter = "Alles";
  toonTaken();
});

filterHoog.addEventListener("click", function () {
  huidigFilter = "Hoog";
  toonTaken();
});

filterLaag.addEventListener("click", function () {
  huidigFilter = "Laag";
  toonTaken();
});

function voegTaakToe() {
  const taakNaam = document.getElementById("taak-input").value.trim();
  const prioriteit = document.getElementById("prioriteit-select").value;

  // Verwijder oude waarschuwing
  const oudeWaarschuwing = document.querySelector(".waarschuwing");
  if (oudeWaarschuwing) {
    oudeWaarschuwing.remove();
  }

  // Check of BEIDE velden zijn ingevuld
  if (taakNaam === "" || prioriteit === "") {
    const waarschuwing = document.createElement("p");
    waarschuwing.textContent = "Vul alle velden in!";
    waarschuwing.classList.add("waarschuwing");
    document.getElementById("output").appendChild(waarschuwing);
    return;
  }

  taakId++;

  const taakObject = {
    id: taakId,
    naam: taakNaam,
    prioriteit: prioriteit, // Geen .toLowerCase()!
  };

  taken.push(taakObject);

  // Maak BEIDE inputs leeg
  document.getElementById("taak-input").value = "";
  document.getElementById("prioriteit-select").value = "";

  toonTaken();
}

function toonTaken() {
  const output = document.getElementById("output");
  output.innerHTML = "";

  for (let i = 0; i < taken.length; i++) {
    // Als filter "Alles" is, toon alles
    // Anders, toon alleen als prioriteit matched met filter
    if (huidigFilter === "Alles" || taken[i].prioriteit === huidigFilter) {
      const card = document.createElement("div");
      card.classList.add("product-card");

      const p = document.createElement("p");
      p.textContent = `${taken[i].naam} (${taken[i].prioriteit})`;

      const verwijderButton = document.createElement("button");
      verwijderButton.textContent = "Verwijder";
      verwijderButton.addEventListener("click", function () {
        taken.splice(i, 1);
        toonTaken();
      });

      card.appendChild(p);
      card.appendChild(verwijderButton);
      output.appendChild(card);
    }
  }
}
