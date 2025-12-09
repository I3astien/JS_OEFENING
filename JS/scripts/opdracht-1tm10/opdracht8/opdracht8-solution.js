// Opdracht 8: String Manipulatie

function telWoorden(str) {
  return str.trim().split(/\s+/).filter(woord => woord).length;
}

function draaiOm(str) {
  return str.split('').reverse().join('');
}

function isPalindroom(str) {
  const cleaned = str.toLowerCase().replace(/\s+/g, '');
  const flipped = cleaned.split('').reverse().join('');
  return cleaned === flipped;
}

function maakInitialen(str) {
  return str
    .trim()
    .split(/\s+/)
    .map(woord => woord[0].toUpperCase())
    .join('');
}

// Tests
console.log('telWoorden("hallo wereld"):', telWoorden("hallo wereld"));
console.log('telWoorden("dit is een langere zin"):', telWoorden("dit is een langere zin"));

console.log('draaiOm("JavaScript"):', draaiOm("JavaScript"));
console.log('draaiOm("hallo"):', draaiOm("hallo"));

console.log('isPalindroom("racecar"):', isPalindroom("racecar"));
console.log('isPalindroom("Noor gaf ik cigara en eenaragic ki fa grooN"):', isPalindroom("Noor gaf ik cigara en eenaragic ki fa grooN"));
console.log('isPalindroom("hello"):', isPalindroom("hello"));

console.log('maakInitialen("Jan Pieter Klaas"):', maakInitialen("Jan Pieter Klaas"));
console.log('maakInitialen("Bas Westerbeek"):', maakInitialen("Bas Westerbeek"));

// Feedback op Bas' poging:
// Goed:
// - telWoorden is perfect 
// - draaiOm is perfect 
// - Je gebruikt moderne methods (.map, .filter, regex) 
//
// Fout:
// - isPalindrome negeert hoofdletters en spaties niet (.toLowerCase() en .replace())
// - maakInitialen maakt lowercase initialen ipv uppercase
// - Alleen 1 test voor maakInitialen, rest niet getest
//
// Focus voor volgende opdracht:
// - Test je code! Je moet elke functie uitproberen
// - .toLowerCase() / .toUpperCase() voor hoofdletters
// - .replace(/\s+/g, '') om spaties te verwijderen
