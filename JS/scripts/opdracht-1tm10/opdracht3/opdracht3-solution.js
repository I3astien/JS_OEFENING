// Opdracht 3: Arrays en Loops

function telTotaal(array) {
  let som = 0;
  for (let i = 0; i < array.length; i++) {
    som += array[i];
  }
  return som;
}

function vindMaximum(array) {
  let max = array[0];
  for (let i = 1; i < array.length; i++) {
    if (array[i] > max) {
      max = array[i];
    }
  }
  return max;
}

function telEven(array) {
  let count = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}

// Tests
console.log('telTotaal([1, 2, 3, 4]):', telTotaal([1, 2, 3, 4]));
console.log('telTotaal([10, 20, 30]):', telTotaal([10, 20, 30]));

console.log('vindMaximum([5, 2, 9, 1]):', vindMaximum([5, 2, 9, 1]));
console.log('vindMaximum([100, 50, 200]):', vindMaximum([100, 50, 200]));

console.log('telEven([1, 2, 3, 4, 5, 6]):', telEven([1, 2, 3, 4, 5, 6]));
console.log('telEven([1, 3, 5, 7]):', telEven([1, 3, 5, 7]));

// Feedback op Bas' poging:
// Goed:
// - telEven is perfect 
// - Je snapt loops en arr.length 
//
// Fout:
// - telTotaal gebruikt destructuring [a,b,c,d] - werkt alleen met exact 4 getallen
// - vindMaximum accepteert 4 losse parameters ipv 1 array parameter
// - Geen const/let voor somTotaal (regel 3) - maakt het globaal
//
// Focus voor volgende opdracht:
// - Parameter moet een array zijn, niet losse waardes
// - Gebruik loops voor flexibele array lengtes
// - Altijd const/let gebruiken