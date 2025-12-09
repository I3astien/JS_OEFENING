// Opdracht 2: Functies met Return Values

function vermenigvuldig(a, b) {
  return a * b;
}

function isEven(getal) {
  return getal % 2 === 0;
}

function berekenBTW(bedrag) {
  return bedrag * 0.21;
}

// Tests
console.log('vermenigvuldig(5, 3):', vermenigvuldig(5, 3));
console.log('vermenigvuldig(10, 4):', vermenigvuldig(10, 4));
console.log('vermenigvuldig(7, 6):', vermenigvuldig(7, 6));

console.log('isEven(4):', isEven(4));
console.log('isEven(7):', isEven(7));
console.log('isEven(10):', isEven(10));

console.log('berekenBTW(100):', berekenBTW(100));
console.log('berekenBTW(50):', berekenBTW(50));
console.log('berekenBTW(200):', berekenBTW(200));

// Feedback op Bas' poging:
// Goed:
// - Functies met parameters en return 
// - vermenigvuldig en isEven correct 
//
// Fout:
// - berekenBTW heet 'metBTW' en heeft 2 parameters ipv 1
// - berekenBTW berekent totaal (bedrag * 1.21) ipv BTW-bedrag (bedrag * 0.21)
// - Copy-paste fouten in console.logs (labels kloppen niet met tests)
//
// Focus voor volgende opdracht:
// - Opdracht nauwkeurig lezen (aantal parameters, wat returnen)
// - Console.log labels checken
