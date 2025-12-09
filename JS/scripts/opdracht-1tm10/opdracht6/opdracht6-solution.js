// Opdracht 6: Objects Verwerken

function maakProduct(naam, prijs) {
  return {
    naam: naam,
    prijs: prijs,
    prijsMetBTW: prijs * 1.21,
  };
}

function geefKorting(product, kortingspercentage) {
  const nieuweprijs = product.prijs * (1 - kortingspercentage / 100);
  return {
    naam: product.naam,
    prijs: nieuweprijs,
    prijsMetBTW: nieuweprijs * 1.21,
  };
}

function printProduct(product) {
  return `Product: ${product.naam}, Prijs: �${product.prijs}, Prijs met BTW: �${product.prijsMetBTW}`;
}

// Tests
const laptop = maakProduct("Laptop", 1000);
console.log(laptop);

const muis = maakProduct("Muis", 50);
console.log(muis);

const laptopMetKorting = geefKorting(laptop, 10);
console.log(laptopMetKorting);

const muisMetKorting = geefKorting(muis, 20);
console.log(muisMetKorting);

console.log(printProduct(laptop));
console.log(printProduct(laptopMetKorting));

// Feedback op Bas' poging:
// Goed:
// - maakProduct is correct 
// - Je gebruikt object properties goed 
//
// Fout:
// - geefKorting accepteert geen kortingspercentage parameter (hardcoded 0.9)
// - geefKorting returned object met 'prijsMetKorting' ipv 'prijs'
// - printProduct doet console.log ipv return
// - Niet genoeg tests (1x per functie ipv minstens 2x)
//
// Focus voor volgende opdracht:
// - Parameters tellen - opdracht zegt "accepteert X en Y"
// - Return vs console.log - functies returnen, jij logt daarna
// - Object properties consistent houden
