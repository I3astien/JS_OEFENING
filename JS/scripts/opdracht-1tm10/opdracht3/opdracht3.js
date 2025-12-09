// Opdracht 3: Arrays en Loops
function telTotaal([a, b, c, d]) {
  somTotaal = a + b + c + d;
  return somTotaal;
}
console.log("Totaal vinden:");
console.log("telTotaal([1, 2, 3, 4])):", telTotaal([1, 2, 3, 4]));
console.log("telTotaal([2, 4, 6, 8])):", telTotaal([2, 4, 6, 8]));
console.log("telTotaal([4, 8, 12, 16])):", telTotaal([4, 8, 12, 16]));

function vindMaximum(a, b, c, d) {
  const max = Math.max(a, b, c, d);
  return max;
}
console.log("");
console.log("Maximum vinden:");
console.log("vindMaximum(5, 2, 9, 1)):", vindMaximum(5, 2, 9, 1));
console.log("vindMaximum(1, 2, 3, 4)):", vindMaximum(1, 2, 3, 4));
console.log("vindMaximum(4, 13, 2, 20)):", vindMaximum(4, 13, 2, 20));

function telEven(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count++;
    }
  }
  return count;
}
console.log("");
console.log("Hoeveelheid even getallen vinden:");
console.log("telEven([1, 2, 3, 4])):", telEven([1, 2, 3, 4, 5, 6]));
console.log("telEven([1, 2, 3, 4])):", telEven([1, 2, 3, 4]));
console.log("telEven([3, 1, 5, 7])):", telEven([3, 1, 5, 7]));
