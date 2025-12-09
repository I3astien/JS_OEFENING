// Opdracht 11: DOM Manipulatie Basis

function toonBericht(str) {
  document.getElementById("test-id1").innerHTML = str;
}

function maakLijst(arr) {
  const ul = document.createElement("ul");

  arr.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  document.getElementById("test-id2").appendChild(ul);
}

function wisAlles() {
  document.getElementById("test-id1").innerHTML = "";
}

function maakKnop(button) {
  document.getElementById("test-id3").innerHTML = button;
}

toonBericht("<p>Dit is een test!</p>");

maakLijst(["test1", "test2", "test3"]);

wisAlles();

maakKnop("<button>test</button>");
