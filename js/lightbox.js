document.addEventListener("DOMContentLoaded", () => {

// =============================
// GLOSSARY DEFINITIE   Joden: text: Gidi Markuszower: Joodse Lobbyist uit Israel image: assets/images.jpg
// =============================

  const glossary = {
  "Fascistische": {
    text: "Een politieke beweging die vaak autoritair, nationalistisch en extreem rechts is.",
    image: "assets/Fasces_FR2.svg.png"
  },
  "Fascisme": {
    text: "Een politieke beweging die vaak autoritair, nationalistisch en extreem rechts is.",
      image: "assets/Fasces_FR2.svg.png"
  },
  "Reinhard Heydrich": {
    text: "Reinhard Tristan Eugen Heydrich was een Duits nazileider en Reichsprotektor van Protectoraat Bohemen en Moravië. Zijn bijnamen waren onder andere: De slager van Praag, de beul van Praag en het Blonde Beest",
    image: "assets/Bundesarchiv_Bild_146-1969-054-16,_Reinhard_Heydrich.jpg"
  },
  "Franz Jozef (1830-1916)": {
    text: "Hij was van 1848 tot 1916 keizer van Oostenrijk en apostolisch koning van Hongarije",
    image: "assets/Emperor_Francis_Joseph.jpg"
  },
  "Karel (1887-1922)": {
    text: "Hij was van 1916 tot 1918 als Karel I de laatste keizer van Oostenrijk, als Karel IV koning van Hongarije en Kroatië en als Karel III koning van Bohemen.",
    image: "assets/Porträt_Kaiser_Karls_I._von_Habsburg-Lothringen_mit_den_Orden_vom_Goldenen_Vlies.jpg"
  },
  "Russische Revolutie": {
    text: "De Russische Revolutie (1917) was een reeks omwentelingen in Rusland waarbij het tsaristische regime werd omvergeworpen en uiteindelijk de bolsjewieken onder leiding van Lenin de macht overnamen, wat leidde tot de oprichting van de Sovjet-Unie.",
    image: "assets/e4c80cd2f17bdba5f351b8bb199814b4.jpg"
  },
  "Pools-Litouwse Gemenebest": {
    text: "Historische staat (1569-1795) die Polen en Litouwen verenigde als een federatie.",
    image: "assets/Chorągiew_królewska_króla_Zygmunta_III_Wazy.svg.png"
  },
  "Conferentie van Potsdam": {
    text: "De Conferentie van Potsdam (1945) was een bijeenkomst van de geallieerde leiders — onder wie Truman, Churchill en Stalin — waarin afspraken werden gemaakt over de naoorlogse ordening van Duitsland en Europa.",
      image: "assets/Potsdam_conference_1945-1.jpg"
  },
  "Truman": {
    text: "Harry S. Truman was de 33e president van de Verenigde Staten (1945–1953) en gaf leiding aan het land in de slotfase van de Tweede Wereldoorlog en tijdens het begin van de Koude Oorlog, onder meer via de Truman-doctrine en het Marshallplan.",
      image: "assets/truman-healthcare-gettyimages-515411776.avif"
  },
  "Churchill": {
    text: "Winston Churchill was Brits premier tijdens de Tweede Wereldoorlog (1940–1945) en stond bekend om zijn vastberaden leiderschap en retorische toespraken waarmee hij het Verenigd Koninkrijk mobiliseerde tegen nazi-Duitsland.",
      image: "assets/aca8d8afc6b207633760216952124e56.jpg"
  },
  "Pruisen": {
    text: "Pruisen was een historisch Duits staat en later provincie die zich uitstrekte over het huidige noordoosten van Polen, Kaliningrad (Rusland), Litouwen en delen van Duitsland.",
    image: "assets/Duchy_of_Prussia.svg.png"
  },
  "Pommeren": {
    text: "Pommeren was een historisch gebied langs de zuidelijke Oostzeekust dat zich uitstrekte van het huidige noordoosten van Duitsland tot het noordwesten van Polen en het belangrijkste handelscentrum was voor de Hanze.",
    image: "assets/Pomeraniae_Ducatus_Tabula.jpg"
  },
  "Oostmark": {
    text: "Oostmark was de historische benaming voor de Nieuwe Mark (Neumark), een gebied van de provincie Brandenburg dat zich bevond ten oosten van de Oder-rivier in het huidige westen van Polen.",
    image: "assets/Entwicklung-der-Neumark.jpg"
  },
  "Silezië": {
    text: "Silezië was een historische regio die zich uitstrekte over het huidige zuidwesten van Polen, noordoostelijk Tsjechië en een klein deel van oostelijk Duitsland, bekend om zijn mijnbouwindustrie en complexe etnische geschiedenis.",
    image: "assets/Silesia_(Now).png"
  },
  "Hanze": {
    text: "De Hanze was een economisch en politiek samenwerkingsverband van voornamelijk Noord-Europese handelssteden dat vanaf de late middeleeuwen een dominante positie innam in de maritieme en stedelijke handel rond de Noord- en Oostzee.",
    image: "assets/Kaart_Hanzesteden_en_handelsroutes.jpg"
  },
  "Duitse Orde": {
    text: "De Duitse Orde was een rooms-katholieke ridderorde die tijdens de kruistochten werd opgericht en zich ontwikkelde tot een religieus-militaire machtsfactor in Oost-Europa, waar zij door middel van verovering, kerstening en bestuur een eigen territoriale staat vestigde.",
    image: "assets/Slider-01.jpg"
  },
  "Renaissancestijl": {
    text: "De renaissancestijl is een kunst- en architectuurstroming die teruggrijpt op de klassieke vormentaal van de oudheid en wordt gekenmerkt door symmetrie, proportie, perspectief en een herwaardering van humanistische idealen.",
    image: "assets/_The_School_of_Athens__by_Raffaello_Sanzio_da_Urbino.jpg"
  },
  "Bohemen": {
    text: "Bohemen was een historisch kroonland in het westen van Tsjechië dat lange tijd een belangrijke politieke en culturele kern vormde binnen het Heilige Roomse Rijk en later onder Habsburgs bestuur kwam te staan.",
    image: "assets/Czech_Republic_-_Bohemia,_Moravia_and_Silesia_(en).png"
  },
  "Moravië": {
    text: "Moravië was een historisch gebied in het oosten van Tsjechië dat als markgraafschap functioneerde en bestuurlijk nauw verbonden was met Bohemen binnen de Habsburgse monarchie.",
    image: "assets/Czech_Republic_-_Bohemia,_Moravia_and_Silesia_(en).png"
  },
  "Habsburgse Rijk": {
    text: "Het Habsburgse Rijk was een dynastieke grootmacht die vanaf de late middeleeuwen via erfopvolging en huwelijkspolitiek een uitgestrekt, multi-etnisch territorium bestuurde in Midden- en Oost-Europa.",
    image: "assets/clqja5xib2t81.jpg"
  },
  "Lijflandse Confederatie": {
    text: "Middeleeuws machtsverband in het Baltische gebied onder Duitse invloed.",
    image: "assets/livonian_confederation_circa_ad_1500_by_niceoomfie_dfycra4-fullview.jpg"
  },
  "Verdrag van München": {
    text: "Het Verdrag van München was een overeenkomst tussen nazi-Duitsland, Italië, Groot-Brittannië en Frankrijk waarbij het Sudetenland aan Duitsland werd toegewezen, zonder deelname van Tsjecho-Slowakije aan de onderhandelingen. Het verdrag is een klassiek voorbeeld van de politiek van appeasement, waarbij Groot-Brittannië en Frankrijk probeerden oorlog te voorkomen door toe te geven aan de territoriale eisen van Hitler. Deze concessie bleek uiteindelijk ineffectief en droeg bij aan de verdere escalatie die leidde tot de Tweede Wereldoorlog.",
    image: "assets/Bundesarchiv_Bild_183-R69173,_Münchener_Abkommen,_Staatschefs.jpg"
  },
  "Ottomaanse": {
    text: "Het Ottomaanse rijk was een Turks, islamitisch, multicultureel en strategisch belangrijk imperium dat van de 14e tot het begin van de 20e eeuw grote delen van Zuidoost-Europa, het Midden-Oosten en Noord-Afrika omvatte.",
    image: "assets/OttomanEmpireMain.png.webp"
  },
  "Miklós Horthy": {
    text: "Miklós Horthy was van 1920 tot 1944 regent van Hongarije en leidde het land als autoritaire leider tijdens het interbellum en de Tweede Wereldoorlog.",
    image: "assets/084eb5d45abe07b18a75c9c6d8fa248f.jpg"
  },
  "Catharina de Grote": {
    text: "Catharina de Grote was tsarina van Rusland van 1762 tot 1796 en staat bekend om haar verregaande modernisering van bestuur, cultuur en uitbreiding van het Russische Rijk.",
    image: "assets/catherine-the-great-gettyimages-544238316.jpg"
  },
  "Hitler": {
    text: "Adolf Hitler was de Duitse dictator van 1933 tot 1945, leider van de nationaalsocialistische partij en verantwoordelijk voor het uitbreken van de Tweede Wereldoorlog en de Holocaust.",
    image: "assets/hitler---saluto-nazista-orig.jpg"
  },
  "Stalin": {
    text: "Jozef Vissarionovitsj Djoegasjvili Stalin was de leider van de Sovjet-Unie van 1924 tot 1953, bekend om zijn totalitaire bewind, industrialisatieprogramma’s, collectivisatie van de landbouw en grootschalige politieke repressie.",
    image: "assets/ebdf46155d0107058ba35985f6022625.jpg"
  },
  "Duitse zone": {
    text: "Na de Tweede Wereldoorlog werd Duitsland opgedeeld in vier bezettingszones: de Amerikaanse, Britse, Franse en Sovjetzone. Deze zones werden beheerd door de geallieerde mogendheden en dienden om het land te demilitariseren, te denazificeren en politieke stabiliteit te herstellen, wat uiteindelijk leidde tot de oprichting van twee Duitse staten in 1949: de Bondsrepubliek Duitsland (West-Duitsland) en de Duitse Democratische Republiek (Oost-Duitsland).",
    image: "assets/Map-Germany-1945.svg.png"
  },
  "Molotov–Ribbentrop-pact": {
    text: "Een niet-aanvalsverdrag van 1939 tussen de Sovjet-Unie en nazi-Duitsland, inclusief geheime afspraken over de verdeling van Oost-Europa.",
    image: "assets/MolotovRibbentropStalin.jpg.webp"
  },
  "Nationaalsocialisme": {
    text: "De politieke ideologie van Adolf Hitler en de NSDAP in Duitsland, gekenmerkt door racisme, antisemitisme en totalitaire staatscontrole.",
    image: "assets/Flag_of_the_NSDAP_(1920–1945).svg.png"
  },
  "Nazisme": {
    text: "De politieke ideologie van Adolf Hitler en de NSDAP in Duitsland, gekenmerkt door racisme, antisemitisme en totalitaire staatscontrole.",
    image: "assets/Flag_of_the_NSDAP_(1920–1945).svg.png"
  },
  "Anschluss": {
    text: "De annexatie van Oostenrijk door nazi-Duitsland in 1938, waarbij Oostenrijk bij het Duitse Rijk werd gevoegd.",
    image: "assets/Bundesarchiv_Bild_137-049278,_Anschluss_Österreich.jpg"
  },
  "Lebensraum": {
    text: "Nazi-idee dat Duitsland meer leefruimte in Oost-Europa moest veroveren.",
    image: "assets/OIP.jpg"
  },
  "Asmogendheden": {
    text: "De landen die tijdens de Tweede Wereldoorlog samen met nazi-Duitsland vochten, zoals Italië en Japan."
  },
  "Urbanisatie": {
    text: "Urbanisatie is het proces waarbij een groeiend deel van de bevolking zich in steden vestigt, meestal als gevolg van industrialisatie, economische kansen en veranderingen in werkgelegenheid en infrastructuur."
  },
  "Dual samenleving": {
    text: "Twee bevolkingsgroepen leven samen, maar met verschillende rechten of invloed."
  },
  "Beurskrach": {
    text: "Een plotselinge instorting van de aandelenmarkt."
  },
  "Rijksduitsers": {
    text: "Duitsers die binnen Duitsland woonden. Ze werden gezien als inwoners van de Duitse staat."
  },
  "Ostsiedlung": {
    text: "Duitse naam voor de Migratie van Duitse groepen naar gebieden in Oost-Europa."
  },
  "Donauschwaben": {
    text: "Duitsers die zich vestigden langs de rivier de Donau."
  },
  "Herbevolking": {
    text: "Opnieuw bevolken van een gebied na oorlog of leegloop."
  },
  "Autonome rechten": {
    text: "Rechten om jezelf gedeeltelijk zelfstandig te besturen."
  },
  "Nationalistische ideeën": {
    text: "Sterke nadruk op trots en loyaliteit aan de eigen natie."
  },
  "Assimileerden": {
    text: "Zich aanpassen aan de cultuur van de meerderheid."
  },
  "Imperialisme": {
    text: "Streven van een land om zijn macht en invloed uit te breiden."
  },
  "Nazificatie": {
    text: "Het overnemen van ideeën en kenmerken van het nazisme."
  },
  "Kulturbund": {
    text: "Organisatie van de Duitse minderheid in Joegoslavië die later nazistisch werd."
  },
  "Geïsoleerde buffer": {
    text: "Apart gelegen gebied dat dient als bescherming tegen vijanden."
  },
  "Autonomie": {
    text: "Recht om jezelf zelfstandig te besturen."
  },
  "Antisemitisme": {
    text: "Haat of discriminatie tegen Joden."
  },
  "Coherente groep": {
    text: "Hechte, samenhangende groep."
  },
  "Russosfeer": {
    text: "Gebied waar de Russische cultuur veel invloed heeft."
  },
  "Russificatie": {
    text: "Beleid om andere volken Russisch te maken in taal en cultuur."
  },
  "Collectivisatie": {
    text: "Samenvoegen van privébezit (zoals land) tot gemeenschappelijk bezit onder de staat."
  },
  "Deportatie": {
    text: "Gedwongen verplaatsing van een bevolkingsgroep."
  },
  "Collaboratie": {
    text: "Samenwerken met de vijand."
  },
  "Hybride cultuur": {
    text: "Gemengde cultuur met invloeden uit meerdere landen."
  },
  "Gekerstend": {
    text: "Tot het christendom bekeerd."
  },
  "Reformatie": {
    text: "Zestiende-eeuwse hervorming van het christendom waarbij het protestantisme ontstond."
  },
  "Diaspora": {
    text: "Verspreiding van een volk over verschillende landen."
  },
  "Homogene gemeenschap": {
    text: "Groep mensen die sterk op elkaar lijkt in afkomst of cultuur."
  },
  "Concessies": {
    text: "Gedwongen toegevingen of opofferingen."
  },
  "Paramilitaire organisatie": {
    text: "Gewapende groep die lijkt op een leger maar geen officieel staatsleger is."
  },
  "Annexatie": {
    text: "Inlijving van een gebied door een ander land."
  },
  "Repressie": {
    text: "Harde onderdrukking door een overheid."
  },
  "Capitulatie": {
    text: "Officiële overgave van een land in oorlog."
  },
  "Juridisch vacuüm": {
    text: "Situatie zonder duidelijke wetten of rechtsbescherming."
  },
  "Interneringskamp": {
    text: "Kamp waar mensen zonder proces worden vastgehouden."
  },
  "Decreet": {
    text: "Officieel besluit van een regering met wettelijke kracht."
  },
  "Geallieerde commissie": {
    text: "Bestuur van meerdere overwinnende landen samen."
  },
  "Goelag": {
    text: "Sovjet-werkkamp voor gevangenen."
  },
  "Geïnterneerd": {
    text: "Opgesloten zonder normale rechtsprocedure."
  },
  "Herdistributie": {
    text: "Herverdeling van bezit of land door de overheid."
  },
  "Repatriëring": {
    text: "Terugkeer van mensen naar het land van herkomst."
  },
  "Destalinisatie": {
    text: "Afbouw van het strenge beleid na de dood van Stalin."
  },
  "Landhervorming": {
    text: "Herverdeling van grond door de overheid."
  },
  "Bureaucratisch": {
    text: "Georganiseerd via officiële regels en administratie."
  },
  "Etnische zuivering": {
    text: "Verwijderen van een bevolkingsgroep uit een gebied."
  },
  "Nationaliseren": {
    text: "Bezit overnemen door de staat."
  },
  "Demografische transformatie": {
    text: "Grote verandering in de samenstelling van de bevolking."
  },
  "Culturele ontworteling": {
    text: "Verlies van eigen cultuur en identiteit door gedwongen verandering."
  },
  "Fundamenteel": {
    text: "Heel ingrijpend of van grote betekenis."
  },
  "Bestaanszekerheid": {
    text: "Zekerheid dat je genoeg middelen hebt om te leven."
  },
  "Internering": {
    text: "Opsluiting zonder normaal proces."
  },
  "Ontworteling": {
    text: "Verlies van thuis en identiteit."
  },
  "Buitenproportioneel": {
    text: "Onevenredig groot in verhouding tot de oorzaak."
  },
  "Demografisch": {
    text: "Betrekking hebbend op de samenstelling van de bevolking."
  },
  "Verdrijving": {
    text: "Gedwongen verplaatsing van een bevolkingsgroep uit een gebied."
  },
  "Semi-nomadisch": {
    text: "Levensstijl waarbij men deels nomadisch en deels sedentair is."
  },
  "Ontginning": {
    text: "In cultuur brengen van onontgonnen land voor landbouw of bewoning."
  },
  "Erfpacht": {
    text: "Grond die in gebruik wordt gegeven met het recht tot erfopvolging."
  },
  "Germanisatiebeleid": {
    text: "Beleid om Duitse taal, cultuur en identiteit op te leggen aan andere volkeren."
  },
  "Sociaal-Darwinistisch": {
    text: "Ideologie die de principes van evolutie en natuurlijke selectie toepast op maatschappelijke verhoudingen."
  },
  "Sociaaldemocratische": {
    text: "Sociaaldemocratisch verwijst naar een politieke stroming die streeft naar sociale rechtvaardigheid en economische gelijkheid binnen een democratisch bestel, waarbij hervormingen via parlementaire middelen en een actieve rol van de staat in de economie centraal staan."
  },
  "Ultranationalisme": {
    text: "Extreem en agressief nationalisme dat de eigen natie boven alles stelt."
  },
  "Autonomiebeleid": {
    text: "Beleid dat bepaalde groepen zelfbestuur en zelfbeschikking toekent binnen een groter staatsverband."
  },
  "Stadsrechten": {
    text: "Juridisch kader dat steden bepaalde privileges, zelfbestuur en wetgeving geeft."
  }
};

    const main = document.querySelector("main");
    if (!main) return;

    const glossaryWords = Object.keys(glossary)
        .sort((a, b) => b.length - a.length);

    if (!glossaryWords.length) return;

    const escapedWords = glossaryWords.map(word =>
        word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    );

    const combinedRegex = new RegExp(
        `(^|[^\\p{L}])(${escapedWords.join("|")})(?=[^\\p{L}]|$)`,
        "giu"
    );

function processParagraph(p) {

    const usedWords = new Set();

    function walk(node) {

        if (node.nodeType === 3) {

            let text = node.nodeValue;
            let changed = false;

            glossaryWords.forEach(word => {

                if (usedWords.has(word)) return;

                const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

                // GEEN lookbehind meer
                const regex = new RegExp(
                    `(^|[^A-Za-zÀ-ÖØ-öø-ÿ])(${escaped})(?=$|[^A-Za-zÀ-ÖØ-öø-ÿ])`,
                    "i"
                );

                const match = text.match(regex);
                if (!match) return;

                usedWords.add(word);
                changed = true;

                text = text.replace(regex, (full, before, found) => {
                    return `${before}<span class="auto-tooltip" data-word="${word}">${found}</span>`;
                });

            });

            if (changed) {
                const wrapper = document.createElement("span");
                wrapper.innerHTML = text;
                node.parentNode.replaceChild(wrapper, node);
            }
        }

        else if (node.nodeType === 1) {

            if (
                ["H1","H2","H3","H4","H5","H6","FIGCAPTION","A","SCRIPT","STYLE","IMG"]
                    .includes(node.tagName) ||
                node.classList.contains("auto-tooltip")
            ) {
                return;
            }

            Array.from(node.childNodes).forEach(walk);
        }
    }

    walk(p);
}

    main.querySelectorAll("p").forEach(processParagraph);

    /*
    =============================
    TOOLTIP
    =============================
    */

    function setupTooltips() {

        document.querySelectorAll(".auto-tooltip").forEach(el => {

            const word = el.dataset.word;
            const data = glossary[word];
            if (!data) return;

            let tooltip = null;
            let hideTimeout = null;

            function positionTooltip() {
                const rect = el.getBoundingClientRect();
                tooltip.style.position = "absolute";
                tooltip.style.left = rect.left + window.scrollX + "px";
                tooltip.style.top = rect.bottom + window.scrollY + 8 + "px";
            }

            function showTooltip() {

                if (tooltip) return;

                tooltip = document.createElement("div");
                tooltip.className = "tooltip-box";

                tooltip.innerHTML = `
                    ${data.image ? `<img src="${data.image}" class="tooltip-img">` : ""}
                    <p>${data.text}</p>
                `;

                document.body.appendChild(tooltip);
                positionTooltip();

                tooltip.addEventListener("mouseenter", () => {
                    if (hideTimeout) clearTimeout(hideTimeout);
                });

                tooltip.addEventListener("mouseleave", hideTooltip);
            }

            function hideTooltip() {
                hideTimeout = setTimeout(() => {
                    if (tooltip) {
                        tooltip.remove();
                        tooltip = null;
                    }
                }, 150);
            }

            el.addEventListener("mouseenter", () => {
                if (hideTimeout) clearTimeout(hideTimeout);
                showTooltip();
            });

            el.addEventListener("mouseleave", hideTooltip);

            window.addEventListener("scroll", () => {
                if (tooltip) positionTooltip();
            });
        });
    }

    setupTooltips();
});
