/* =====================================================================
   ALLE REISGEGEVENS STAAN IN DIT BESTAND. Pas hier aan, niet in index.html.

   Lege lijst  []  = de site toont automatisch een voorbeeldtekst.
   Voorbeeld activiteit / bezienswaardigheid / tip:
     doen: [ { naam: "Naam", tekst: "Korte uitleg", link: "https://..." } ]
   Voorbeeld restaurant (maximaal 5 per maaltijd):
     ontbijt: [ { naam: "Naam", tekst: "Waarom leuk", link: "https://..." } ]
   Eigen foto: zet hem in de map "fotos" en vul in:
     foto: { bestand: "fotos/sarapiqui.jpg" }
   ===================================================================== */

const REIS = {
  titel: "Costa Rica",
  ondertitel: "22 dagen tussen jungle, nevelwoud en twee kusten",
  start: "2027-03-23",
  einde: "2027-04-13",
  heroFoto: { commons: "Uvita strand.jpg", maker: "Haakon S. Krohn" }
};

const VERBLIJVEN = [
  {
    id: "san-jose", plaats: "San José / Alajuela", naam: "Hotel Villa San Ignacio",
    van: "2027-03-23", tot: "2027-03-24", thema: "stad",
    adres: "Cruce Poas & Grecia, Tambor, 20802 Alajuela, Costa Rica",
    maps: "Villa San Ignacio, Alajuela, Costa Rica",
    link: "http://www.villasanignacio.com", linkTekst: "Website hotel",
    intro: "Aankomen, auto ophalen en bijkomen van de vlucht.",
    kaart: { lat: 10.02, lon: -84.23 },
    foto: {},
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Lodge Oropel, Sarapiquí", reistijd: "", vervoer: "Met de huurauto" }
  },
  {
    id: "sarapiqui", plaats: "Sarapiquí", naam: "Lodge Oropel",
    van: "2027-03-24", tot: "2027-03-28", thema: "jungle",
    adres: "1 Oropel Trail, Puerto Viejo de Sarapiquí, Heredia 41001",
    maps: "Oropel Lodge, Puerto Viejo de Sarapiqui, Costa Rica",
    link: "", linkTekst: "",
    intro: "Vier nachten in het laaglandregenwoud.",
    kaart: { lat: 10.45, lon: -84.01 },
    foto: {},
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Finca las Luciérnagas, Bajos del Toro", reistijd: "", vervoer: "Met de huurauto" }
  },
  {
    id: "sarchi", plaats: "Sarchí Norte / Bajos del Toro", naam: "Finca las Luciérnagas",
    van: "2027-03-28", tot: "2027-03-31", thema: "waterval",
    adres: "2 km ten noorden van de kerk van Bajos del Toro, camino a Río Segundo, Sarchí, Alajuela",
    maps: "Finca las Luciernagas, Bajos del Toro, Costa Rica",
    link: "", linkTekst: "",
    intro: "Drie nachten in de bergen rond Bajos del Toro.",
    kaart: { lat: 10.22, lon: -84.30 },
    foto: { commons: "Catarata del Toro. Waterfall. Costa Rica.jpg", maker: "Steve Jurvetson (CC BY 2.0)", bij: "Catarata del Toro" },
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Trogon Lodge, San Gerardo de Dota", reistijd: "", vervoer: "Met de huurauto" }
  },
  {
    id: "dota", plaats: "San Gerardo de Dota", naam: "Trogon Lodge",
    van: "2027-03-31", tot: "2027-04-03", thema: "nevel",
    adres: "San Gerardo de Dota, 10980, Costa Rica",
    maps: "Trogon Lodge, San Gerardo de Dota, Costa Rica",
    link: "https://sp.booking.com/hotel/cr/trogon-lodge.html", linkTekst: "Bekijk op Booking.com",
    intro: "Drie nachten hoog in het nevelwoud.",
    kaart: { lat: 9.55, lon: -83.81 },
    foto: { commons: "Cataract on the Rio Savegre.jpg", maker: "Dennis (CC BY 2.0)", bij: "Río Savegre" },
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Ballena Rey Hotel, Uvita", reistijd: "", vervoer: "Met de huurauto" }
  },
  {
    id: "uvita", plaats: "Uvita", naam: "Ballena Rey Hotel",
    van: "2027-04-03", tot: "2027-04-04", thema: "zee",
    adres: "Van restaurant La Fogata 150 m zuidoost, Calle del Mariposario, 60504 Uvita",
    maps: "Ballena Rey Hotel, Uvita, Costa Rica",
    link: "https://bookitbutton.booking.com/hotel/cr/ballena-rey-bahia-ballena-uvita-de-osa.en-gb.html", linkTekst: "Bekijk op Booking.com",
    intro: "Eén nacht aan de Stille Oceaan.",
    kaart: { lat: 9.16, lon: -83.74 },
    foto: { commons: "Uvita strand.jpg", maker: "Haakon S. Krohn", bij: "Playa Uvita" },
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Drake Bay via Sierpe", reistijd: "", vervoer: "Auto naar Sierpe, daarna de boot van 11.30 uur",
      etappes: [ { label: "Auto: Uvita → Sierpe", van: "Ballena Rey Hotel, Uvita, Costa Rica", naar: "Sierpe, Puntarenas, Costa Rica" } ] }
  },
  {
    id: "drake", plaats: "Drake Bay", naam: "Jacamar Corcovado Drake Bay",
    van: "2027-04-04", tot: "2027-04-08", thema: "zee",
    adres: "Calle a los Planes, Bahía Drake, tegenover Drake Divers, 60503 Drake",
    maps: "Jacamar Corcovado Drake Bay, Costa Rica",
    link: "https://sp.booking.com/hotel/cr/jacamar.html", linkTekst: "Bekijk op Booking.com",
    intro: "Vier nachten aan de rand van Corcovado.",
    kaart: { lat: 8.69, lon: -83.66 },
    foto: { commons: "Parque Nacional Corcovado.JPG", maker: "José R.", bij: "Corcovado" },
    doen: [ { naam: "Tour Corcovado, Sirena Station", tekst: "Dinsdag 6 april" }, { naam: "Snorkeltour", tekst: "Woensdag 7 april" } ],
    zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Clarita's Beach Bar & Resort, Jacó", reistijd: "", vervoer: "Boot naar Sierpe (tijd nog invullen), daarna de auto",
      etappes: [ { label: "Auto: Sierpe → Jacó", van: "Sierpe, Puntarenas, Costa Rica", naar: "Clarita's Beach Bar & Resort, Jaco, Costa Rica" } ] }
  },
  {
    id: "jaco", plaats: "Jacó", naam: "Clarita's Beach Bar & Resort",
    van: "2027-04-08", tot: "2027-04-12", thema: "zonsondergang",
    adres: "Calle Jardín, Jacó, Costa Rica",
    maps: "Clarita's Beach Bar & Resort, Jaco, Costa Rica",
    link: "https://www.bestwestern.com/en_US/book/hotels-in-jaco/clarita-s-beach-bar-resort-worldhotels-elite/propertyCode.70622.html", linkTekst: "Website hotel",
    intro: "Vier nachten strand als afsluiter.",
    kaart: { lat: 9.61, lon: -84.63 },
    foto: {},
    doen: [], zien: [], eten: { ontbijt: [], lunch: [], diner: [] }, tips: [],
    volgende: { naar: "Luchthaven SJO", reistijd: "", vervoer: "Begin van de middag vertrekken; auto inleveren",
      etappes: [ { label: "Auto: Jacó → luchthaven SJO", van: "Clarita's Beach Bar & Resort, Jaco, Costa Rica", naar: "Aeropuerto Internacional Juan Santamaria, Alajuela" } ] }
  }
];

/* Extra gebeurtenissen per dag (datum: lijst) */
const DAGEN = {
  "2027-03-23": ["✈️ Düsseldorf → Parijs (AF1307, 09.40)", "✈️ Parijs → San José (AF0588, 13.25, aankomst 18.15)", "🚗 Huurauto ophalen en naar het hotel"],
  "2027-03-24": ["🚗 Rijden naar Sarapiquí"],
  "2027-03-28": ["🚗 Rijden naar Bajos del Toro", "🐣 Eerste Paasdag: reken op terugreisverkeer"],
  "2027-03-31": ["🚗 Rijden naar San Gerardo de Dota"],
  "2027-04-03": ["🚗 Rijden naar Uvita"],
  "2027-04-04": ["🚗 Rijden naar Sierpe (op tijd vertrekken)", "⛵ 11.30 uur: boot naar Drake Bay"],
  "2027-04-06": ["🐒 Tour naar Corcovado, Sirena Station"],
  "2027-04-07": ["🤿 Snorkeltour"],
  "2027-04-08": ["⛵ Boot terug naar Sierpe", "🚗 Rijden naar Jacó"],
  "2027-04-12": ["🚗 Begin van de middag naar SJO, auto inleveren", "✈️ San José → Parijs (19.05)"],
  "2027-04-13": ["🛬 13.50 uur aankomst Parijs", "✈️ Parijs → Düsseldorf (17.30, aankomst 18.40)"]
};

const VLUCHTEN = [
  { titel: "Heenreis", datum: "Dinsdag 23 maart", nummer: "AF1307", van: "DUS", naar: "CDG", vertrek: "09.40", aankomst: "11.00" },
  { titel: "Heenreis", datum: "Dinsdag 23 maart", nummer: "AF0588", van: "CDG", naar: "SJO", vertrek: "13.25", aankomst: "18.15" },
  { titel: "Terugreis", datum: "Maandag 12 april", nummer: "AF04311", van: "SJO", naar: "CDG", vertrek: "19.05", aankomst: "13.50 (13 april)",
    let: "Controleer het vluchtnummer op je ticket: Air France gebruikt voor SJO → Parijs AF431 (AF0431)." },
  { titel: "Terugreis", datum: "Dinsdag 13 april", nummer: "AF10006", van: "CDG", naar: "DUS", vertrek: "17.30", aankomst: "18.40",
    let: "Controleer het vluchtnummer op je ticket: waarschijnlijk is dit AF1006." }
];

const FEESTDAGEN = [
  { datum: "Donderdag 25 en vrijdag 26 maart", naam: "Semana Santa: Witte Donderdag en Goede Vrijdag", waar: "Jullie zijn dan in Sarapiquí", verblijf: "sarapiqui",
    letop: [ "Banken en overheidskantoren zijn dicht, en ook veel winkels en bedrijven kunnen gesloten zijn: regel contant geld, tanken en boodschappen uiterlijk woensdag 24 maart.",
      "Reken op extra drukte op de weg en op stranden.", "Bussen rijden minder.", "Reserveer tours en diners vooraf. Over alcoholverkoop lopen de berichten uiteen: vraag het ter plekke na." ],
    doen: [ "Natuurparken blijven open en zijn vaak rustiger dan de stranden.", "Kijk in een dorp in de buurt naar een processie (vraag de lodge naar tijden) en houd respectvol afstand." ] },
  { datum: "Zondag 11 april", naam: "Día de Juan Santamaría", waar: "Jullie zijn dan in Jacó", verblijf: "jaco",
    letop: [ "Nationale feestdag ter herinnering aan de Slag bij Rivas (1856). Hij valt op zondag en schuift niet door naar maandag.", "Kantoren en banken zijn dicht; controleer openingstijden. Een zondag aan het strand kan druk zijn." ],
    doen: [ "De grootste viering is traditioneel in Alajuela, de geboorteplaats van Santamaría. Dat ligt niet naast Jacó.", "Geniet van een stranddag en vraag het hotel of er lokaal iets te doen is." ] }
];
