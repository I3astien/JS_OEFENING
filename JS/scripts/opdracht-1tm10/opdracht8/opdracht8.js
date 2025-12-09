// Opdracht 8: String Manipulatie
function telWoorden(str) {
  return str
    .trim()
    .split(/\s+/)
    .filter((woord) => woord).length;
}

function draaiOm(str) {
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  let flipped = str.split("").reverse().join("");
  return flipped === str; // ik weet niet hoe ik de hoofdletters en spaties moet negeren...
}

function maakInitialen(str) {
  return str
    .trim()
    .split(/\s+/)
    .map((woord) => woord[0])
    .join("");
}

console.log(maakInitialen("Pieter Bastiaan Westerbeek"));
