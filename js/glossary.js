// =============================
// ARTIKELENLIJST
// =============================

const artikelen = [
  { titel: "Baltische staten", url: "balticum.html" },
  { titel: "Sudetenland", url: "sudetenland.html" },
  { titel: "Rusland", url: "rusland.html" },
  { titel: "Roemenië", url: "roemenie.html" },
  { titel: "Polen", url: "polen.html" },
  { titel: "Overig", url: "overig.html" },
  { titel: "Hongarije", url: "hongarije.html" },
  { titel: "Joegoslavië", url: "joegoslavie.html" },  
  { titel: "Logo", url: "logo.html" },
  { titel: "Voorwoord", url: "voorwoord.html" },
  { titel: "Profielwerkstuk", url: "profielwerkstuk.html" }
];


// =============================
// ZOEKTERM UIT URL
// =============================

const params = new URLSearchParams(window.location.search);
const query = params.get("q")?.toLowerCase() || "";

const zoektermElement = document.getElementById("zoekterm");
const resultatenLijst = document.getElementById("resultaten");

if (zoektermElement) {
  zoektermElement.innerText = query
    ? `Zoekresultaten voor: "${query}"`
    : "Voer een zoekterm in";
}


// =============================
// ARTIKELEN LADEN
// =============================

async function laadArtikelen() {

  for (const artikel of artikelen) {

    try {

      const response = await fetch(artikel.url);

      if (!response.ok) throw new Error("Pagina niet geladen");

      const html = await response.text();

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      // alleen tekst uit main halen
      const main = doc.querySelector("main");

      artikel.tekst = main ? main.innerText.toLowerCase() : "";

    } catch (err) {

      console.error("Fout bij laden van:", artikel.url);
      artikel.tekst = "";

    }
  }

  zoekArtikelen();
}


// =============================
// ZOEKEN
// =============================

function zoekArtikelen() {

  if (!resultatenLijst) return;

  resultatenLijst.innerHTML = "";

  artikelen.forEach(artikel => {

    if (query && artikel.tekst.includes(query)) {

      const li = document.createElement("li");

      li.innerHTML = `
        <a href="${artikel.url}?highlight=${encodeURIComponent(query)}">
          ${artikel.titel}
        </a>
      `;

      resultatenLijst.appendChild(li);
    }
  });

  if (resultatenLijst.children.length === 0) {

    resultatenLijst.innerHTML = "<li>Geen resultaten gevonden.</li>";

  }
}


// =============================
// START SCRIPT
// =============================

laadArtikelen();
