// Opdracht 6: Objects Verwerken
const product = maakProduct("Laptop", 500);

function maakProduct(naam, prijs) {
  return {
    naam: naam,
    prijs: prijs,
    prijsMetBTW: prijs * 1.21,
  };
}

function geefKorting(product) {
  const prijsMetKorting = product.prijs * 0.9;
  return {
    naam: product.naam,
    prijsMetKorting: prijsMetKorting,
    prijsMetBTW: prijsMetKorting * 1.21,
  };
}

function printProduct(product) {
  console.log(
    `Product: ${product.naam}, Prijs: €${product.prijs}, Prijs met BTW: €${product.prijsMetBTW}`
  );
}

printProduct(product);
