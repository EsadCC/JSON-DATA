const producten = [
  { naam: "Muis", prijs: 25 },
  { naam: "Toetsenbord", prijs: 59 },
  { naam: "Monitor", prijs: 199 }
];

const jsonString = JSON.stringify(producten);
const terugNaarArray = JSON.parse(jsonString);

let totaal = 0;
for (const product of terugNaarArray) {
  totaal += product.prijs;
}

const duur = terugNaarArray.filter(product => product.prijs > 50);

const lijst = document.querySelector("#lijst");
for (const product of terugNaarArray) {
  const li = document.createElement("li");
  li.textContent = product.naam + " - €" + product.prijs;
  lijst.appendChild(li);
}

const eersteEl = document.querySelector("#eerste");
const totaalEl = document.querySelector("#totaal");
const aantalEl = document.querySelector("#aantal");
const duurLijst = document.querySelector("#duurLijst");

eersteEl.textContent =
  "Eerste product: " +
  terugNaarArray[0].naam +
  " (€" +
  terugNaarArray[0].prijs +
  ")";

totaalEl.textContent = "Totale prijs: €" + totaal;
aantalEl.textContent = "Aantal producten: " + terugNaarArray.length;

for (const product of duur) {
  const li = document.createElement("li");
  li.textContent = product.naam + " (€" + product.prijs + ")";
  duurLijst.appendChild(li);
}

const gemiddelde = totaal / terugNaarArray.length;

const gemEl = document.createElement("p");
gemEl.textContent = "Gemiddelde prijs: €" + gemiddelde.toFixed(2);
document.body.appendChild(gemEl);
