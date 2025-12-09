// Opdracht 4: Arrays Filteren en Transformeren

function verdubbel(array) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(array[i] * 2);
  }
  return result;
}

function filterOneven(array) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
      result.push(array[i]);
    }
  }
  return result;
}

function berekenPrijzenMetBTW(array) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(array[i] * 1.21);
  }
  return result;
}

// Tests
console.log('verdubbel([1, 2, 3]):', verdubbel([1, 2, 3]));
console.log('verdubbel([5, 10, 15]):', verdubbel([5, 10, 15]));

console.log('filterOneven([1, 2, 3, 4, 5]):', filterOneven([1, 2, 3, 4, 5]));
console.log('filterOneven([2, 4, 6, 8]):', filterOneven([2, 4, 6, 8]));

console.log('berekenPrijzenMetBTW([100, 50]):', berekenPrijzenMetBTW([100, 50]));
console.log('berekenPrijzenMetBTW([10, 20, 30]):', berekenPrijzenMetBTW([10, 20, 30]));

// Feedback op Bas' poging:
// Goed:
// - verdubbel is perfect 
// - berekenPrijzenMetBTW is perfect 
//
// Fout:
// - filterOneven telt het aantal oneven getallen (return count)
// - Moet een array returnen met de oneven getallen, niet tellen
// - Je hebt letterlijk telEven uit opdracht 3 gekopieerd en aangepast
//
// Focus voor volgende opdracht:
// - Opdracht nauwkeurig lezen: "nieuwe array teruggeeft"
// - Filter = nieuwe array bouwen met .push(), niet tellen
