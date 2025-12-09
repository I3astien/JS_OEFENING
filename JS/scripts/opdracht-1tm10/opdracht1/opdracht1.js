const huidigJaar = 2025;
const geboorteJaar = 2006;
let isVolwassen = true;

let berekenLeeftijd = huidigJaar - geboorteJaar;
console.log(berekenLeeftijd);

if (berekenLeeftijd <= 17) {
  isVolwassen = false;
} else {
  isVolwassen = true;
}
console.log(isVolwassen);
