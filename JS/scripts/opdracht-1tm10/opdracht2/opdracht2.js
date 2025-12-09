// Opdracht 2: Functies met Return Values

console.log("Vermenigvuldiging:");
function vermenigvuldig(a, b) {
  const vermenigvuldigd = a * b;
  return vermenigvuldigd;
}
console.log("vermenigvuldig(5, 3)):", vermenigvuldig(5, 3));
console.log("vermenigvuldig(10, 4)):", vermenigvuldig(10, 4));
console.log("vermenigvuldig(10, 4)):", vermenigvuldig(13, 2));

console.log("");
console.log("Evenheids check:");
function isEven(evenMaybe) {
  const checkEven = evenMaybe % 2 === 0;
  return checkEven;
}
console.log("isEven(5)):", isEven(5));
console.log("isEven(5)):", isEven(6));
console.log("isEven(5)):", isEven(10));

console.log("");
console.log("Met BTW:");
function metBTW(geldGetal, btw) {
  const addBTW = geldGetal * btw;
  return addBTW;
}
console.log("metBTW(10, 1.21)):", metBTW(10, 1.21));
console.log("metBTW(10, 1.21)):", metBTW(12, 1.21));
console.log("metBTW(10, 1.21)):", metBTW(15, 1.21));
