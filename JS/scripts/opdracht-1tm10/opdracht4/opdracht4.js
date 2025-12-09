// Opdracht 4: Arrays filterOnevenen en Transformeren
console.log("Verdubbel een array:");
function verdubbel(arr) {
  let verdubbeld = [];
  for (let i = 0; i < arr.length; i++) {
    verdubbeld.push(arr[i] * 2);
  }
  return verdubbeld;
}
console.log("verdubbel([3, 1, 7]):", verdubbel([3, 1, 7]));
console.log("verdubbel([4, 2, 8]):", verdubbel([4, 2, 8]));
console.log("verdubbel([8, 4, 16]):", verdubbel([8, 4, 16]));

function filterOneven(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      count++;
    }
  }
  return count;
}
console.log("");
console.log("Totaal oneven getallen vinden:");
console.log(
  "filterOneven([1, 2, 3, 4, 5, 6])):",
  filterOneven([1, 2, 3, 4, 5, 6])
);
console.log("filterOneven([1, 2, 3, 4])):", filterOneven([1, 2, 3, 4]));
console.log("filterOneven([3, 1, 5, 7])):", filterOneven([3, 1, 5, 7]));

console.log("");
console.log("BTW over een array toevoegen:");
function berekenPrijzenMetBTW(arr) {
  let prijzenBerekendMetBTW = [];
  for (let i = 0; i < arr.length; i++) {
    prijzenBerekendMetBTW.push(arr[i] * 1.21);
  }
  return prijzenBerekendMetBTW;
}
console.log(
  "berekenPrijzenMetBTW([3, 1, 7]):",
  berekenPrijzenMetBTW([3, 1, 7])
);
console.log(
  "berekenPrijzenMetBTW([4, 2, 8]):",
  berekenPrijzenMetBTW([4, 2, 8])
);
console.log(
  "berekenPrijzenMetBTW([8, 4, 16]):",
  berekenPrijzenMetBTW([8, 4, 16])
);
