// Opdracht 9: Regex Validatie en Extractie

function isGeldigEmail(str) {
  let emailCheck = /@.+\..+/.test(str);
  return emailCheck;
}

function haalGetallenUit(str) {
  let getallenFilter = str.match(/\d+/g);
  return getallenFilter;
}

function vervangNummers(str) {
  return str.replace(/\d/g, "*");
}

function telVocalen(str) {
  return str
    .trim()
    .match(/[aeiou]/g)
    .join(" ");
}

console.log(isGeldigEmail("baswest2006@icloud.com"));
console.log(haalGetallenUit("baswest2006@icloud.com"));
console.log(vervangNummers("baswest2006@icloud.com"));
console.log(telVocalen("baswest2006@icloud.com"));
