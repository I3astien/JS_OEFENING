// Opdracht 18: Event Listeners met Buttons
function maakVerwijderKnop(str) {
  const targetDiv = document.getElementById("test-id18");
  const p = document.createElement("p");
  p.textContent = str;

  const button = document.createElement("button");
  button.textContent = "Verwijder Card";
  button.className = "verwijderButton";

  targetDiv.appendChild(p);
  targetDiv.appendChild(button);

  button.addEventListener("click", function () {
    targetDiv.remove();
  });
}
maakVerwijderKnop("Hoi dit is een test!");

function maakToggleKnop(str) {
  const targetDiv = document.getElementById("test-id18");
  const p = document.createElement("p");
  p.textContent = str;

  const button = document.createElement("button");
  button.textContent = "Verberg content";
  button.className = "vtButton";

  targetDiv.appendChild(p);
  targetDiv.appendChild(button);

  let isVisible = true;

  button.addEventListener("click", function () {
    isVisible = !isVisible;
    p.style.display = isVisible ? "block" : "none";
    button.textContent = isVisible ? "Verberg content" : "Toon content";
  });
}
maakToggleKnop("Hoi dit is een test!");
