export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  featureLink: string;
  featureLabel: string;
  keywords: string[];
  relatedSlugs?: string[];
  /** Contextual sign-up prompt shown inside the article, after `afterSection`. */
  cta?: BlogPostCta;
  sections: BlogSection[];
}

export interface BlogPostCta {
  heading: string;
  text: string;
  buttonLabel: string;
  /** Main button target; defaults to sign-up. */
  href?: string;
  preview: "substitution-plan" | "lineup" | "lineup-7" | "none";
  /** Zero-based index of the section the prompt follows. */
  afterSection: number;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  /** Small data table shown under the paragraphs. */
  table?: { head: string[]; rows: string[][] };
  /** Internal links shown under the section. */
  links?: { label: string; href: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "opstelling-7-tegen-7-voetbal",
    title: "Opstelling 7 tegen 7: formaties en tips",
    description:
      "Welke formatie werkt het best bij 7 tegen 7? Van 2-3-1 tot 3-2-1: de beste opstellingen voor 7x7-competities, toernooien en G-voetbal, met tips.",
    date: "2026-02-28",
    readingTime: "5 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Opstellingen maken",
    keywords: ["opstelling 7 tegen 7", "formatie 7v7", "7x7 voetbal opstelling", "7 tegen 7 formaties"],
    relatedSlugs: ["wisselschema-jeugdvoetbal", "opstelling-maken-voetbal", "voetbal-teamindeling-maken"],
    cta: {
      heading: "Je 2-3-1 klaar om te delen",
      text: "Kies de formatie, sleep je spelers op hun plek en plan de wissels. Je team krijgt de opstelling als afbeelding in de groepsapp.",
      buttonLabel: "Maak je 7 tegen 7 opstelling",
      href: "/tools/opstelling",
      preview: "lineup-7",
      afterSection: 1,
    },
    sections: [
      {
        heading: "Waarom 7 tegen 7?",
        paragraphs: [
          "7 tegen 7 speel je op een half veld: in 7x7-competities voor senioren en veteranen, op toernooien, bij G-voetbal en in partijvormen op de training. Iedereen raakt de bal vaker dan bij 11 tegen 11, en met minder spelers is de tactiek overzichtelijk.",
          "Let op bij jeugdteams: de KNVB laat JO8 tot en met JO10 6 tegen 6 spelen en JO11 en JO12 8 tegen 8. Vanaf JO13 is het 11 tegen 11. De formaties hieronder zijn voor 7 tegen 7; speel je in de jeugdcompetitie, kies dan de vorm van je leeftijdscategorie.",
          "Als coach is het belangrijk om een formatie te kiezen die past bij het niveau van je team. Hieronder bespreken we de meest gebruikte opstellingen.",
        ],
      },
      {
        heading: "De 2-3-1 formatie",
        paragraphs: [
          "De 2-3-1 is de meest populaire formatie voor 7v7. Je speelt met een keeper, 2 verdedigers, 3 middenvelders en 1 spits. Het voordeel: een sterk middenveld dat zowel kan aanvallen als verdedigen.",
          "Deze formatie werkt goed als je spelers hebt die graag combineren. De buitenste middenvelders schuiven mee naar voren bij balbezit en zakken terug bij balverlies.",
        ],
      },
      {
        heading: "De 3-2-1 formatie",
        paragraphs: [
          "Met 3 verdedigers, 2 middenvelders en 1 spits kies je voor meer defensieve zekerheid. Ideaal voor teams die nog aan het leren zijn en vaker de bal verliezen.",
          "De 3 verdedigers geven rust aan de opbouw. De buitenste verdedigers kunnen bij balbezit opschuiven als vleugelverdediger, waardoor je alsnog breedte creëert.",
        ],
      },
      {
        heading: "De 2-2-2 formatie",
        paragraphs: [
          "Een gebalanceerde formatie met 2 verdedigers, 2 middenvelders en 2 aanvallers. Werkt goed als je twee sterke spitsen hebt die samen druk kunnen zetten.",
          "Let op: het middenveld kan leeg aanvoelen als de middenvelders niet goed doorschuiven. Zorg dat ze weten wanneer ze moeten aansluiten bij de aanval of terug moeten zakken.",
        ],
      },
      {
        heading: "Tips voor de coach",
        paragraphs: [
          "Laat spelers op verschillende posities spelen — zeker bij jeugdteams. Dit bevordert de algehele ontwikkeling. Een verdediger die ook weleens spits speelt, begrijpt beter hoe aanvallers denken.",
          "Gebruik wisselschema's om ervoor te zorgen dat iedereen evenveel speeltijd krijgt. Bij jeugdvoetbal is eerlijke speeltijdverdeling belangrijker dan winnen. Met een tool als MyTeamPlanner plan je wissels vooraf en zie je automatisch hoeveel minuten elke speler maakt.",
        ],
      },
    ],
  },
  {
    slug: "wisselschema-jeugdvoetbal",
    title: "Wisselschema jeugdvoetbal: voorbeeld 8 tegen 8",
    description:
      "Hoe maak je een wisselschema? Stap voor stap, met een uitgewerkt voorbeeld voor een JO11-team: 8 tegen 8, 2x 30 minuten, tien spelers. Zo verdeel je speeltijd eerlijk.",
    date: "2026-02-25",
    readingTime: "5 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Wisselschema maken",
    keywords: [
      "wisselschema jeugdvoetbal",
      "hoe maak je een wisselschema",
      "wisselschema maken",
      "wisselschema 8 tegen 8",
      "speeltijd verdelen",
      "eerlijk wisselen voetbal",
    ],
    relatedSlugs: ["opstelling-7-tegen-7-voetbal", "beschikbaarheid-bijhouden-team", "opstelling-maken-voetbal"],
    cta: {
      heading: "Maak je eigen wisselschema in 1 minuut",
      text: "Vul je spelers in, kies je speelvorm en krijg direct een eerlijk schema met speelminuten. Gratis en zonder account; delen in de groepsapp met één tik.",
      buttonLabel: "Maak je wisselschema",
      href: "/tools/wisselschema/8-tegen-8",
      preview: "substitution-plan",
      afterSection: 3,
    },
    sections: [
      {
        heading: "Waarom eerlijke speeltijd belangrijk is",
        paragraphs: [
          "Bij jeugdvoetbal draait het niet om winnen — het draait om ontwikkeling. De KNVB adviseert coaches om alle spelers evenveel speeltijd te geven, ongeacht hun niveau. Spelers die op de bank zitten, leren niets en verliezen hun motivatie.",
          "Toch is het in de praktijk lastig. Met 14 spelers en 7 plekken moet je goed plannen. Een wisselschema helpt je om vooraf te bepalen wie wanneer speelt.",
        ],
      },
      {
        heading: "Stap 1: Bepaal je wisselmomenten",
        paragraphs: [
          "Bij een wedstrijd van 2x 30 minuten kun je bijvoorbeeld wisselen na 12, 24, 36 en 48 minuten. Dat geeft je vijf speelperiodes van 12 minuten, en in elke periode kunnen andere spelers op de bank zitten.",
          "Houd het simpel: wissel per periode 2-3 spelers tegelijk. Zo houd je structuur in het team en voorkom je dat alles door elkaar loopt.",
        ],
      },
      {
        heading: "Stap 2: Verdeel de minuten",
        paragraphs: [
          "Tel het totaal aantal speelminuten: 8 posities x 60 minuten = 480 speelminuten. Met 12 spelers is dat 40 minuten per speler. Speelt je keeper de hele wedstrijd, reken dan alleen met de veldposities en veldspelers. In de praktijk is het niet altijd exact gelijk; streef naar zo min mogelijk verschil en compenseer de week erna.",
          "Houd bij hoeveel minuten elke speler over het seizoen maakt. Zo kun je compenseren als iemand een keer minder heeft gespeeld.",
        ],
      },
      {
        heading: "Voorbeeld: wisselschema 8 tegen 8 voor een JO11-team",
        paragraphs: [
          "Een JO11-team speelt volgens de KNVB 8 tegen 8, 2x 30 minuten. Dit team heeft tien spelers en speelt 3-3-1: een keeper en negen veldspelers voor zeven veldposities. Dat zijn 7 x 60 = 420 veldminuten, gemiddeld 46 à 47 per speler. De keeper speelt de hele wedstrijd.",
          "Minuut 12: de linksback en de linker middenvelder gaan eruit, de twee wissels komen erin. Minuut 24: de centrale verdediger en de centrale middenvelder gaan eruit, de twee spelers van minuut 12 komen terug. Minuut 36: de rechtsback en de rechter middenvelder eruit, de twee van minuut 24 terug. Minuut 48: de spits en één van de eerste wissels eruit, de twee van minuut 36 terug.",
          "Resultaat: acht veldspelers spelen 48 minuten, één speler 36. Precies gelijk lukt met negen spelers voor zeven plekken niet zonder elke paar minuten te wisselen. Laat daarom elke week een andere speler die extra beurt op de bank nemen, en houd de minuten over het seizoen bij: dan is het na een paar wedstrijden wél eerlijk verdeeld.",
        ],
      },
      {
        heading: "Stap 3: Maak het visueel",
        paragraphs: [
          "Een wisselschema op papier is snel onoverzichtelijk. Gebruik een tool die automatisch berekent hoeveel minuten elke speler speelt bij jouw geplande wissels.",
          "In MyTeamPlanner stel je wisselmomenten in via de lineup-editor. Je sleept spelers naar het veld, plant wanneer ze gewisseld worden, en ziet direct een balkje met de speeltijdverdeling. Zo weet je voor de wedstrijd al of het eerlijk verdeeld is.",
        ],
      },
    ],
  },
  {
    slug: "team-managen-als-voetbaltrainer",
    title: "Team managen als voetbaltrainer",
    description:
      "Herkenbaar? Eindeloze WhatsApp-berichten over wie er kan spelen. Ontdek hoe je als amateurvoetbalcoach je team efficiënt beheert met een teamplanner.",
    date: "2026-02-20",
    readingTime: "4 min",
    featureLink: "/features/wedstrijden",
    featureLabel: "Wedstrijden beheren",
    keywords: ["team managen voetbal", "voetbaltrainer app", "team beheren", "coach app voetbal"],
    relatedSlugs: ["beschikbaarheid-bijhouden-voetbalteam", "communicatie-voetbalteam", "gratis-voetbal-app-voor-je-team"],
    sections: [
      {
        heading: "Het WhatsApp-probleem",
        paragraphs: [
          "Elke amateurvoetbalcoach kent het: je stuurt woensdag een bericht in de groep \"Wie kan er zaterdag?\" en dan begint het wachten. Drie spelers reageren meteen, vijf lezen het bericht maar zeggen niets, en de rest heeft de melding gemist.",
          "Vrijdagavond weet je nog steeds niet of je genoeg spelers hebt. Je begint privéberichten te sturen. \"Hé, kun je zaterdag?\" Keer op keer, week na week. Het kost je meer tijd dan de tactische voorbereiding.",
        ],
      },
      {
        heading: "Waarom WhatsApp niet werkt voor teambeheer",
        paragraphs: [
          "WhatsApp is geweldig voor communicatie, maar niet ontworpen voor teamorganisatie. Berichten verdwijnen in de stroom. Er is geen overzicht van wie er kan en wie niet. En als coach heb je geen manier om te zien wie het bericht heeft gelezen maar niet heeft gereageerd.",
          "Bovendien: als je ook opstellingen, scores en statistieken wilt bijhouden, heb je al snel drie apps en een notitieboekje nodig. Dat moet simpeler.",
        ],
      },
      {
        heading: "Alles op één plek",
        paragraphs: [
          "Een teamplanner bundelt alles wat je als coach nodig hebt. Wedstrijden plannen, beschikbaarheid ophalen, opstellingen maken en scores bijhouden — zonder te schakelen tussen apps.",
          "Het grootste voordeel: spelers reageren zelf. Ze openen de app, tikken op \"beschikbaar\" of \"afwezig\", en jij ziet het meteen in een overzicht. Geen berichten meer tellen in WhatsApp.",
        ],
      },
      {
        heading: "Gratis starten",
        paragraphs: [
          "MyTeamPlanner is gratis en speciaal gebouwd voor amateurvoetbal in Nederland. Je maakt in 2 minuten je team aan, stuurt een uitnodigingslink naar je spelers, en je bent klaar.",
          "Werkt op elke telefoon via de browser — geen app store nodig. Probeer het en ontdek hoeveel tijd je bespaart.",
        ],
      },
    ],
  },
  {
    slug: "beschikbaarheid-bijhouden-voetbalteam",
    title: "Beschikbaarheid bijhouden voetbalteam",
    description:
      "Stop met WhatsApp-berichten tellen. Leer hoe je de beschikbaarheid van je voetbalteam bijhoudt met een simpele tool die automatisch herinneringen stuurt.",
    date: "2026-02-15",
    readingTime: "3 min",
    featureLink: "/features/beschikbaarheid",
    featureLabel: "Beschikbaarheid bijhouden",
    keywords: ["beschikbaarheid voetbalteam", "wie kan er spelen", "beschikbaarheid bijhouden", "teamplanner voetbal"],
    relatedSlugs: ["team-managen-als-voetbaltrainer", "communicatie-voetbalteam", "gratis-voetbal-app-voor-je-team"],
    sections: [
      {
        heading: "Het probleem: niemand reageert",
        paragraphs: [
          "Je kent het vast. Het is donderdag, de wedstrijd is zaterdag, en je hebt nog maar 6 reacties van 18 spelers. Je stuurt nog een herinnering, pingt individuele spelers aan, en uiteindelijk weet je vrijdagavond pas of je genoeg spelers hebt.",
          "Dit kost coaches gemiddeld 30-60 minuten per week. Tijd die je beter kunt besteden aan tactiek, training of gewoon aan je gezin.",
        ],
      },
      {
        heading: "Maak het makkelijk om te reageren",
        paragraphs: [
          "De sleutel is: hoe makkelijker het is om te reageren, hoe meer spelers het doen. Met een teamplanner openen spelers de app en tikken ze met één vinger op \"beschikbaar\", \"afwezig\" of \"misschien\". Geen tekst typen, geen scroll door WhatsApp-berichten.",
          "Automatische herinneringen zorgen ervoor dat iedereen op tijd reageert. Geen handmatig nabellen meer.",
        ],
      },
      {
        heading: "Realtime overzicht voor de coach",
        paragraphs: [
          "Als coach zie je in één oogopslag wie er kan spelen. Een groen/rood/oranje grid toont de beschikbaarheid van je hele selectie. Je weet meteen of je genoeg spelers hebt, of dat je een extra bericht moet sturen.",
          "Dit overzicht werkt ook perfect als basis voor je opstelling. Je ziet wie beschikbaar is en sleept ze direct naar het veld.",
        ],
      },
      {
        heading: "Probeer het zelf",
        paragraphs: [
          "Met MyTeamPlanner houd je gratis de beschikbaarheid bij van je hele team. Maak je team aan, nodig je spelers uit met een link, en bij de volgende wedstrijd hoef je niet meer te vragen wie er kan.",
        ],
      },
    ],
  },
  {
    slug: "gratis-voetbal-app-voor-je-team",
    title: "Gratis voetbal app voor je team",
    description:
      "Op zoek naar een gratis app voor je amateurvoetbalteam? MyTeamPlanner biedt wedstrijdbeheer, opstellingen, beschikbaarheid en meer — zonder kosten.",
    date: "2026-02-10",
    readingTime: "4 min",
    featureLink: "/register",
    featureLabel: "Gratis starten",
    keywords: ["gratis voetbal app", "voetbal team app", "gratis teamplanner", "app voor voetbalteam"],
    relatedSlugs: ["team-managen-als-voetbaltrainer", "beschikbaarheid-bijhouden-voetbalteam", "app-voetbaltrainer"],
    sections: [
      {
        heading: "Wat moet een goede voetbal app kunnen?",
        paragraphs: [
          "Als coach van een amateurteam heb je eigenlijk maar een paar dingen nodig: wedstrijden plannen, weten wie er kan spelen, een opstelling maken, en scores bijhouden. Niet meer, niet minder.",
          "Veel apps proberen alles te zijn: communicatie, video-analyse, GPS-tracking, statistieken. Voor een professioneel team misschien handig, maar voor een 5de klasse zaterdagteam of een JO11 team is het overkill. Je wilt iets simpels dat gewoon werkt.",
        ],
      },
      {
        heading: "Wedstrijden en beschikbaarheid",
        paragraphs: [
          "Maak wedstrijden aan met tegenstander, datum en locatie. Of importeer je hele wedstrijdprogramma direct van je clubwebsite. Spelers geven met één tik hun beschikbaarheid door en jij ziet realtime wie er kan spelen.",
          "De verzameltijd wordt automatisch berekend op basis van de wedstrijdtijd en eventuele reistijd voor uitwedstrijden.",
        ],
      },
      {
        heading: "Opstellingen met drag & drop",
        paragraphs: [
          "Kies een formatie (van 4-3-3 tot 7v7 varianten), sleep je beschikbare spelers naar het veld, en plan wisselmomenten. De app berekent automatisch hoeveel minuten elke speler speelt.",
          "Na de wedstrijd vul je de score in en bouw je seizoensstatistieken op. Wie is topscorer? Wie heeft de meeste wedstrijden gespeeld?",
        ],
      },
      {
        heading: "Werkt op elke telefoon",
        paragraphs: [
          "MyTeamPlanner is een webapp die werkt op elke telefoon, tablet en computer. Geen app store nodig — open de link en je kunt meteen aan de slag. Je kunt het ook als app op je homescreen zetten voor snelle toegang.",
          "Het is volledig gratis. Maak je team aan, deel de uitnodigingslink met je spelers via WhatsApp, en je bent binnen 2 minuten klaar.",
        ],
      },
    ],
  },
  {
    slug: "voetbal-training-oefeningen",
    title: "Voetbal training oefeningen voor jeugd (+ thuis)",
    description:
      "Vijf voetbaloefeningen voor de jeugdtraining, drie om thuis te doen en 79 gratis oefeningen op niveau en thema. Van warming-up tot partijvorm.",
    date: "2026-02-05",
    readingTime: "6 min",
    featureLink: "/features/trainingen",
    featureLabel: "Oefeningen bekijken",
    keywords: [
      "voetbal training oefeningen",
      "voetbal training oefeningen jeugd",
      "voetbal oefeningen voor thuis",
      "voetbaltraining thuis",
      "voetbaloefeningen",
      "oefeningen jeugdvoetbal",
    ],
    relatedSlugs: ["voetbalseizoen-plannen", "spelers-beoordelen-jeugdtrainer", "opstelling-7-tegen-7-voetbal"],
    cta: {
      heading: "Je hele training in één plan",
      text: "Kies een warming-up, twee hoofdoefeningen en een partijvorm uit 79 oefeningen. De app telt de minuten op en je spelers zien vooraf wat er op het programma staat.",
      buttonLabel: "Maak je trainingsplan",
      preview: "none",
      afterSection: 2,
    },
    sections: [
      {
        heading: "Het wekelijkse dilemma",
        paragraphs: [
          "Elke coach kent het: het is dinsdagavond, morgen is er training, en je hebt geen idee wat je gaat doen. Je googelt \"voetbal oefeningen\", scrollt door YouTube, en kopieert uiteindelijk een oefening die je vorige maand ook al deed.",
          "Voor seniorenteams is het al lastig, maar voor jeugdteams en G-teams is het nóg moeilijker. De oefeningen moeten passen bij het niveau, het aantal spelers, en het thema dat je wilt trainen.",
        ],
      },
      {
        heading: "5 oefeningen voor de jeugdtraining",
        paragraphs: [
          "Rondo 4 tegen 1 (warming-up, 10 min): vier spelers op de hoeken van een vak van 8 bij 8 meter, één speler in het midden. Na een balverovering wisselt de speler die de fout maakte. Leert aannemen, kijken en snel afspelen.",
          "Passen in driehoeken (passing, 10 min): drie pionnen op 10 meter van elkaar, spelers volgen hun pass. Laat ze eerst met rechts, dan met links spelen. Bij de jongste jeugd liever 6 meter dan 10.",
          "Dribbelen door poortjes (dribbelen, 10 min): zet acht tot tien pionnenpoortjes verspreid in een vak. Iedere speler een bal, in één minuut door zoveel mogelijk poortjes. Jongere spelers tellen hardop, oudere mogen geen poortje twee keer achter elkaar nemen.",
          "1 tegen 1 op een klein doeltje (aanvallen en verdedigen, 15 min): twee rijen naast een doeltje, de trainer speelt de bal in, wie hem heeft valt aan. Kort en intensief, met veel herhalingen per speler.",
          "Partijvorm 4 tegen 4 op kleine doeltjes (partijvorm, 15 min): geen keepers, kleine velden, veel balcontacten. Eindig elke training met een partij — daar komen de spelers voor.",
        ],
        links: [
          { label: "Rondo 4 tegen 2", href: "/voetbaloefeningen/rondo-4-tegen-2" },
          { label: "Passing in driehoek", href: "/voetbaloefeningen/passing-in-driehoek" },
          { label: "Dribbelen en passeren", href: "/voetbaloefeningen/dribbelen-en-passeren" },
          { label: "1 tegen 1 verdedigen", href: "/voetbaloefeningen/1-tegen-1-verdedigen" },
          { label: "Partijvorm warming-up 4v4", href: "/voetbaloefeningen/partijvorm-warming-up-4v4" },
        ],
      },
      {
        heading: "3 voetbaloefeningen voor thuis",
        paragraphs: [
          "Tegen de muur passen: om en om links en rechts tegen een muur of schutting, de bal elke keer eerst aannemen. Tel hoeveel keer het in een minuut lukt en probeer dat record te verbeteren.",
          "Hooghouden: begin met bal laten stuiten, hooghouden, stuiten. Voor de jongste spelers is tien keer achter elkaar al een mooi doel.",
          "Slalom tussen spullen: zet vijf flessen of schoenen op een rij en dribbel er met binnen- en buitenkant voet tussendoor. Zo traint een speler in de tuin of op de stoep wat ook op het veld terugkomt.",
        ],
        links: [{ label: "Tien voetbaloefeningen voor thuis", href: "/voetbaloefeningen/thema/thuis" }],
      },
      {
        heading: "Een bibliotheek met 79 oefeningen",
        paragraphs: [
          "MyTeamPlanner bevat een bibliotheek met 79 kant-en-klare voetbaloefeningen. Elke oefening heeft een duidelijke beschrijving, materiaallijst, en variaties voor verschillende niveaus.",
          "Filter op categorie (passing, positiespel, verdedigen, aanvallen, conditie), moeilijkheidsgraad (basis, gemiddeld, gevorderd), en teamtype (senioren, jeugd, G-team). Zo vind je in seconden de juiste oefening.",
          "Je kunt alle oefeningen ook zonder account bekijken, met opzet, coachingspunten en variaties per leeftijd.",
        ],
        links: [
          { label: "Alle 79 voetbaloefeningen bekijken", href: "/voetbaloefeningen" },
          { label: "Positiespel oefeningen", href: "/voetbaloefeningen/thema/positiespel" },
          { label: "Coördinatie oefeningen", href: "/voetbaloefeningen/thema/coordinatie" },
          { label: "Conditietraining", href: "/voetbaloefeningen/thema/conditie" },
          { label: "Oefeningen voor JO8 en JO9", href: "/voetbaloefeningen/leeftijd/jo8-jo9" },
          { label: "Oefeningen voor JO10", href: "/voetbaloefeningen/leeftijd/jo10" },
          { label: "Oefeningen voor JO11 en JO12", href: "/voetbaloefeningen/leeftijd/jo11-jo12" },
          { label: "Oefeningen voor JO13 tot en met JO15", href: "/voetbaloefeningen/leeftijd/jo13-jo15" },
          { label: "Oefeningen voor JO17 en JO19", href: "/voetbaloefeningen/leeftijd/jo17-jo19" },
          { label: "Oefeningen voor senioren", href: "/voetbaloefeningen/leeftijd/senioren" },
        ],
      },
      {
        heading: "Van oefening naar trainingsplan",
        paragraphs: [
          "Combineer oefeningen tot een compleet trainingsplan. Kies een warming-up, twee hoofdoefeningen en een partijvorm. De app berekent automatisch de totale duur.",
          "Koppel je trainingsplan aan een trainingsevent in de kalender zodat je spelers van tevoren weten wat er op het programma staat.",
        ],
      },
      {
        heading: "Categorieën",
        paragraphs: [
          "De oefeningen zijn verdeeld over 7 categorieën: warming-up, passing, positiespel, verdedigen, aanvallen, conditie en afwerken. Elke categorie bevat oefeningen van basis tot gevorderd niveau.",
          "Of je nu een eenvoudige rondo zoekt voor de warming-up of een complexe aanvalspatronenoefening — je vindt het in de bibliotheek.",
        ],
      },
    ],
  },
  {
    slug: "voetbal-teamindeling-maken",
    title: "Voetbal teamindeling maken: tips voor trainers",
    description:
      "Hoe maak je als trainer een eerlijke en effectieve teamindeling? Van spelerselectie tot posities — praktische tips voor amateurvoetbalcoaches.",
    date: "2026-03-13",
    readingTime: "4 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Opstellingen maken",
    keywords: ["voetbal teamindeling", "teamindeling maken", "voetbal team samenstellen", "teamindeling voetbal coach"],
    relatedSlugs: ["opstelling-7-tegen-7-voetbal", "wisselschema-jeugdvoetbal", "spelers-beoordelen-jeugdtrainer"],
    sections: [
      {
        heading: "Begin bij je spelers, niet bij de formatie",
        paragraphs: [
          "De meeste coaches beginnen bij een formatie: 4-3-3, 4-4-2, of een variant. Maar een goede teamindeling begint bij je spelers. Wie heb je beschikbaar? Wat zijn hun kwaliteiten? Op welke posities voelen ze zich het sterkst?",
          "Ken eerst je selectie — kijk naar snelheid, techniek, ervaring en fitheid. Pas dan kies je een formatie die bij je spelers past, niet andersom. Een 4-3-3 werkt niet als je maar één echte buitenspeler hebt.",
        ],
      },
      {
        heading: "Houd rekening met balans",
        paragraphs: [
          "Een goede teamindeling is meer dan 11 namen op papier. Mix ervaren en onervaren spelers door het veld. Zet een rustige verdediger naast een die graag mee opkomt. Combineer een creatieve middenvelder met iemand die het vuile werk doet.",
          "Denk ook aan links- en rechtsbenige spelers. Een linkspoot op rechtsbuiten snijdt naar binnen, een rechtspoot houdt de breedte. Beide opties zijn geldig, maar het verandert hoe je team speelt.",
        ],
      },
      {
        heading: "Communiceer je keuzes",
        paragraphs: [
          "Spelers accepteren een teamindeling beter als ze begrijpen waarom. Leg uit waarom iemand op een bepaalde positie staat. 'Jij staat centraal achterin omdat je goed overzicht hebt' motiveert meer dan 'zo heb ik het bedacht'.",
          "Bij jeugdteams is dit extra belangrijk. Laat spelers op verschillende posities spelen zodat ze zich breed ontwikkelen. Leg uit dat ze niet altijd op hun favoriete plek staan, maar dat het goed is voor hun ontwikkeling.",
        ],
      },
      {
        heading: "Gebruik een tool",
        paragraphs: [
          "Met pen en papier een teamindeling maken werkt, maar het is niet handig om te delen of aan te passen. Een digitale tool maakt het makkelijker om posities te schuiven, wissels te plannen en je indeling met het team te delen.",
          "In MyTeamPlanner sleep je spelers naar het veld, kies je een formatie en plan je wissels vooraf. Je ziet direct of je indeling klopt en hoeveel minuten elke speler maakt. Spelers kunnen hun positie bekijken in de app.",
        ],
      },
    ],
  },
  {
    slug: "app-voetbaltrainer",
    title: "Voetbaltrainer app: beste apps voor coaches 2026",
    description:
      "De beste voetbaltrainer apps voor amateurcoaches vergeleken: opstellingen, wisselschema's, aanwezigheid en trainingen. Welke past bij jouw team?",
    date: "2026-03-10",
    readingTime: "5 min",
    featureLink: "/register",
    featureLabel: "Gratis starten",
    keywords: ["voetbaltrainer app", "app voetbaltrainer", "voetbal coach app", "beste voetbal app", "teammanagement app voetbal"],
    relatedSlugs: ["gratis-voetbal-app-voor-je-team", "team-managen-als-voetbaltrainer", "communicatie-voetbalteam"],
    sections: [
      {
        heading: "Waarom een app als trainer?",
        paragraphs: [
          "Als amateurvoetbaltrainer besteed je elke week tijd aan organisatie: wie kan er spelen, wat is de opstelling, hoe laat verzamelen. WhatsApp-groepen raken onoverzichtelijk, papieren lijstjes raken kwijt, en aan het eind van het seizoen heb je geen idee wie hoeveel heeft gespeeld.",
          "Een speciale app bespaart je uren per week. Spelers geven zelf hun beschikbaarheid door, je maakt opstellingen op je telefoon, en statistieken worden automatisch bijgehouden. De tijd die je bespaart kun je besteden aan wat echt belangrijk is: trainen en coachen.",
        ],
      },
      {
        heading: "Waar moet je op letten?",
        paragraphs: [
          "Niet elke app is geschikt voor amateurvoetbal. Let op deze punten: gebruiksgemak (je spelers moeten het ook snappen), prijs (gratis of betaalbaar), taal (Nederlandse interface is een pre), en of de app mobiel-eerst is ontworpen.",
          "Veel apps zijn gebouwd voor professionele clubs en zitten vol functies die je niet nodig hebt. GPS-tracking, video-analyse, en uitgebreide tactiekborden — leuk, maar overkill voor een zaterdagteam in de 3e klasse.",
        ],
      },
      {
        heading: "Populaire opties vergeleken",
        paragraphs: [
          "TeamSnap en Spond zijn internationale apps met een grote gebruikersbasis. Ze bieden basisfuncties voor beschikbaarheid en communicatie, maar zijn niet specifiek voor voetbal. SoccerLAB is gericht op professionele clubs en heeft een prijskaartje dat past bij betaald voetbal.",
          "MyTeamPlanner is specifiek gebouwd voor amateurvoetbal in Nederland. Het is volledig gratis, heeft een Nederlandse interface, en biedt precies wat je nodig hebt: wedstrijden plannen, beschikbaarheid ophalen, opstellingen maken met drag & drop, en seizoensstatistieken bijhouden.",
        ],
      },
      {
        heading: "Conclusie",
        paragraphs: [
          "Voor amateurvoetbalcoaches in Nederland is een simpele, gratis tool het beste. Je hebt geen enterprise-software nodig — je hebt iets nodig dat werkt op de telefoon van elke speler, zonder uitleg.",
          "Probeer MyTeamPlanner en ontdek wat het verschil maakt. In 2 minuten je team aangemaakt, uitnodigingslink delen via WhatsApp, en je bent klaar. Geen app store, geen kosten, geen gedoe.",
        ],
      },
    ],
  },
  {
    slug: "voetbalseizoen-plannen",
    title: "Hoe plan je een voetbalseizoen als trainer",
    description:
      "Een nieuw seizoen begint met goede planning. Van selectie samenstellen tot wedstrijdschema importeren — een stappenplan voor amateurcoaches.",
    date: "2026-03-07",
    readingTime: "5 min",
    featureLink: "/features/wedstrijden",
    featureLabel: "Wedstrijden beheren",
    keywords: ["voetbalseizoen plannen", "seizoen voorbereiden voetbal", "voetbal coach planning", "seizoensplanning amateurvoetbal"],
    relatedSlugs: ["team-managen-als-voetbaltrainer", "voetbal-training-oefeningen", "voetbal-teamindeling-maken"],
    sections: [
      {
        heading: "Begin op tijd",
        paragraphs: [
          "Een goed seizoen begint weken voor de eerste wedstrijd. Inventariseer je selectie: wie blijft, wie vertrekt, en zijn er nieuwe spelers? Zorg dat iedereen geregistreerd staat en dat contactgegevens up-to-date zijn.",
          "Maak een planning voor de voorbereiding. Hoeveel trainingen heb je voor de competitie begint? Welke onderwerpen wil je behandelen? Een simpele weekplanning geeft richting aan je voorbereiding.",
        ],
      },
      {
        heading: "Importeer je wedstrijdprogramma",
        paragraphs: [
          "Veel clubs gebruiken voetbal.nl voor hun competitieschema. In plaats van elke wedstrijd handmatig over te nemen, kun je het hele programma in één keer importeren. Inclusief tegenstanders, datums, tijden en locaties.",
          "Met MyTeamPlanner importeer je je wedstrijdprogramma direct. Wedstrijden verschijnen in je kalender en spelers kunnen meteen hun beschikbaarheid doorgeven. De verzameltijd wordt automatisch berekend, inclusief reistijd voor uitwedstrijden.",
        ],
      },
      {
        heading: "Plan je trainingen",
        paragraphs: [
          "Maak een globaal trainingsplan per periode. Wissel techniek, tactiek en conditie af. In de voorbereiding focus je op conditie en teambuilding. Tijdens de competitie werk je aan specifieke verbeterpunten die je in wedstrijden ziet.",
          "Gebruik een oefeningenbibliotheek voor inspiratie. Met 79 kant-en-klare oefeningen hoef je niet elke week het wiel opnieuw uit te vinden. Filter op thema, niveau en aantal spelers om snel de juiste oefening te vinden.",
        ],
      },
      {
        heading: "Houd het overzicht",
        paragraphs: [
          "Gedurende het seizoen stapelen wedstrijden, trainingen en evenementen zich op. Een dashboard dat je in één oogopslag laat zien wat er aankomt, wie er beschikbaar is en wat de stand van zaken is, voorkomt dat je iets vergeet.",
          "Kijk regelmatig naar je seizoensstatistieken. Wie maakt de meeste minuten? Is de speeltijdverdeling eerlijk? Moet je de opstelling aanpassen? Data helpt je om betere beslissingen te nemen als coach.",
        ],
      },
    ],
  },
  {
    slug: "voetbal-statistieken-bijhouden",
    title: "Voetbal statistieken bijhouden: zo doe je dat",
    description:
      "Wil je weten wie je topscorer is of hoeveel minuten elke speler maakt? Leer hoe je eenvoudig voetbalstatistieken bijhoudt voor je amateurteam.",
    date: "2026-03-04",
    readingTime: "4 min",
    featureLink: "/features/wedstrijden",
    featureLabel: "Statistieken bijhouden",
    keywords: ["voetbal statistieken bijhouden", "voetbal stats app", "doelpunten bijhouden voetbal", "speeltijd bijhouden"],
    relatedSlugs: ["wisselschema-jeugdvoetbal", "voetbalseizoen-plannen", "app-voetbaltrainer"],
    sections: [
      {
        heading: "Waarom statistieken bijhouden?",
        paragraphs: [
          "Statistieken geven je objectief inzicht in je team. Wie maakt de meeste minuten? Wie scoort het vaakst? Hoe is de speeltijdverdeling? Zonder data ga je af op gevoel, en dat leidt soms tot verkeerde keuzes.",
          "Vooral bij jeugdvoetbal zijn statistieken waardevol. Ze helpen je om eerlijk te verdelen. Als je ziet dat een speler drie wedstrijden op rij minder dan de helft heeft gespeeld, kun je dat compenseren.",
        ],
      },
      {
        heading: "Welke stats zijn nuttig?",
        paragraphs: [
          "Voor amateurvoetbal hoef je niet alles bij te houden. Focus op de basis: doelpunten, assists, gele en rode kaarten, gespeelde wedstrijden en speelminuten. Dat geeft al een compleet beeld van je seizoen.",
          "Wil je verder gaan? Houd dan ook bij wie er in de basis stond en wie invaller was, en op welke positie iemand speelde. Zo kun je aan het eind van het seizoen zien hoe je team zich heeft ontwikkeld.",
        ],
      },
      {
        heading: "Na elke wedstrijd invullen",
        paragraphs: [
          "De sleutel is consistentie. Maak er een gewoonte van om direct na de wedstrijd de score en individuele stats in te vullen. Het kost 2 minuten en voorkomt dat je het vergeet of achteraf moet reconstrueren.",
          "In MyTeamPlanner vul je na de wedstrijd de eindstand in en kun je per speler doelpunten, assists en kaarten noteren. De app berekent automatisch de speelminuten op basis van je geplande wissels.",
        ],
      },
      {
        heading: "Seizoenshighlights",
        paragraphs: [
          "Aan het eind van het seizoen heb je een schat aan data. Wie was topscorer? Wie speelde de meeste wedstrijden? Wie maakte de meeste minuten? Ideaal voor het seizoensoverzicht op de teamavond.",
          "MyTeamPlanner berekent deze highlights automatisch. Je ziet in één overzicht de seizoenstoppers per categorie. Geen Excel nodig, geen handmatig tellen — gewoon invullen na elke wedstrijd en de app doet de rest.",
        ],
      },
    ],
  },
  {
    slug: "communicatie-voetbalteam",
    title: "Communicatie in een voetbalteam verbeteren",
    description:
      "Slechte communicatie kost je spelers en wedstrijden. Ontdek hoe je als coach de communicatie in je amateurvoetbalteam verbetert.",
    date: "2026-03-01",
    readingTime: "4 min",
    featureLink: "/features/beschikbaarheid",
    featureLabel: "Beschikbaarheid bijhouden",
    keywords: ["communicatie voetbalteam", "team communicatie verbeteren", "voetbal team organiseren", "communicatie coach spelers"],
    relatedSlugs: ["team-managen-als-voetbaltrainer", "beschikbaarheid-bijhouden-voetbalteam", "app-voetbaltrainer"],
    sections: [
      {
        heading: "Het probleem met WhatsApp-groepen",
        paragraphs: [
          "Bijna elk amateurteam heeft een WhatsApp-groep. Handig voor een snelle mededeling, maar zodra je er wedstrijdinformatie, beschikbaarheid en opstellingen doorheen gooit, wordt het een chaos. Belangrijke berichten verdwijnen tussen emoji's, memes en discussies over de Eredivisie.",
          "Niet iedereen leest alles. Sommige spelers zetten de groep op mute. En als coach heb je geen idee wie het bericht over de wedstrijd van zaterdag daadwerkelijk heeft gezien. Het resultaat: vrijdagavond nog steeds geen compleet beeld.",
        ],
      },
      {
        heading: "Scheidt informatie van communicatie",
        paragraphs: [
          "De oplossing is simpel: gebruik WhatsApp voor de gezelligheid en een apart kanaal voor de organisatie. Wedstrijdinfo, beschikbaarheid en opstellingen horen niet in een chatgroep. Ze verdienen een plek waar iedereen ze makkelijk terugvindt.",
          "Een teamplanner fungeert als dat aparte kanaal. Spelers openen de app en zien meteen de eerstvolgende wedstrijd, of ze beschikbaar zijn, en wat de opstelling is. Geen scrollen door 200 berichten om te vinden wanneer ze moeten zijn.",
        ],
      },
      {
        heading: "Maak reageren makkelijk",
        paragraphs: [
          "Hoe minder moeite het kost om te reageren, hoe meer spelers het doen. Een WhatsApp-poll is al beter dan een open vraag, maar een app waar je met één tik je beschikbaarheid doorgeeft is het beste.",
          "Automatische herinneringen helpen ook. Als spelers 2 dagen voor de wedstrijd een melding krijgen dat ze nog niet hebben gereageerd, hoeft de coach niet zelf achter iedereen aan te gaan.",
        ],
      },
      {
        heading: "Wees consistent",
        paragraphs: [
          "Het belangrijkste is consistentie. Stuur informatie altijd via hetzelfde kanaal. Als spelers weten waar ze moeten kijken, hoef je niet meer te herhalen. Na een paar weken is het een gewoonte.",
          "Begin klein: gebruik een teamplanner alleen voor beschikbaarheid. Als dat werkt, voeg je opstellingen toe. En voor je het weet gebruik je het voor alles — van wedstrijdplanning tot seizoensstatistieken.",
        ],
      },
    ],
  },
  {
    slug: "spelers-beoordelen-jeugdtrainer",
    title: "Spelers beoordelen en ontwikkelen: jeugdtrainer",
    description:
      "Hoe beoordeel je spelers eerlijk als jeugdtrainer? Praktische tips voor het bijhouden van vaardigheden en het stimuleren van ontwikkeling.",
    date: "2026-02-26",
    readingTime: "5 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Spelerprofielen bekijken",
    keywords: ["spelers beoordelen jeugd", "jeugdvoetbal evaluatie", "spelers ontwikkelen", "vaardigheden jeugdvoetbal"],
    relatedSlugs: ["voetbal-teamindeling-maken", "wisselschema-jeugdvoetbal", "voetbal-training-oefeningen"],
    sections: [
      {
        heading: "Beoordelen is niet hetzelfde als selecteren",
        paragraphs: [
          "Bij jeugdvoetbal gaat het niet om wie de beste is, maar om wie zich het meeste ontwikkelt. Een speler die in september nauwelijks kon passen maar in maart zuivere ballen geeft, verdient erkenning — ook al is hij niet de beste van het team.",
          "Beoordeel spelers op groei, niet alleen op huidig niveau. Dat betekent dat je een startmeting nodig hebt. Noteer aan het begin van het seizoen waar elke speler staat, en vergelijk dat later met hun ontwikkeling.",
        ],
      },
      {
        heading: "Welke vaardigheden beoordeel je?",
        paragraphs: [
          "Houd het simpel. Focus op de basisvaardigheden: techniek, snelheid, passing, positiespel en inzet. Geef elke vaardigheid een score van 1 tot 10. Dat hoeft niet wetenschappelijk exact te zijn — het gaat om het totaalplaatje.",
          "Herhaal de beoordeling een paar keer per seizoen. Na 3 metingen zie je trends: welke spelers groeien snel, wie stagneert, en waar liggen de verbeterpunten van je team als geheel.",
        ],
      },
      {
        heading: "Maak het visueel",
        paragraphs: [
          "Cijfers in een tabel zijn lastig te interpreteren. Een radardiagram per speler maakt sterke punten en verbeterpunten direct zichtbaar. Je ziet in één oogopslag of iemand een allrounder is of juist uitblinkt op één vlak.",
          "In MyTeamPlanner vul je vaardigheden in per speler en zie je automatisch een radardiagram met hun profiel. Vergelijk spelers naast elkaar om te zien hoe ze zich tot het team verhouden.",
        ],
      },
      {
        heading: "Gebruik beoordelingen voor de training",
        paragraphs: [
          "Beoordelingen zijn niet alleen voor het rapport — ze sturen je trainingsplanning. Als je ziet dat 5 spelers laag scoren op passing, plan dan een passtraining. Als het positiespel achterblijft, werk daar een sessie aan.",
          "Zo maak je de koppeling tussen beoordelen en ontwikkelen. Je traint niet willekeurig, maar gericht op wat je team nodig heeft. Dat is het verschil tussen een goede en een geweldige jeugdtrainer.",
        ],
      },
      {
        heading: "Eerlijk en transparant",
        paragraphs: [
          "Bespreek beoordelingen met spelers en bij jeugd ook met ouders. Leg uit wat je ziet en wat ze kunnen verbeteren. Een cijfer zonder context motiveert niemand, maar een uitleg als 'je passing is gegroeid van een 5 naar een 7, geweldig!' geeft vertrouwen.",
          "Wees eerlijk maar positief. Focus op wat goed gaat en benoem verbeterpunten als kansen, niet als tekortkomingen. Jeugdspelers die zich gewaardeerd voelen, ontwikkelen zich sneller.",
        ],
      },
    ],
  },
  {
    slug: "beste-voetbal-team-app",
    title: "Beste gratis team app voor amateurvoetbal (2026)",
    description:
      "Gratis voetbal team app gezocht? Vergelijk de populairste apps voor amateurvoetbal op beschikbaarheid, opstellingen, communicatie en wedstrijden.",
    date: "2026-04-10",
    readingTime: "6 min",
    featureLink: "/features/beschikbaarheid",
    featureLabel: "Beschikbaarheid bekijken",
    keywords: [
      "voetbal team app",
      "gratis teamplanner",
      "beste app amateurvoetbal",
      "voetbal app gratis",
      "team beheer app",
      "spond alternatief",
    ],
    relatedSlugs: ["beschikbaarheid-bijhouden-team", "opstelling-maken-voetbal"],
    sections: [
      {
        heading: "Waarom een team app voor je voetbalteam?",
        paragraphs: [
          "Wie kent het niet: een overvolle WhatsApp-groep waar de vraag 'wie kan er zaterdag?' verdwijnt tussen foto's, GIF'jes en discussies over de scheidsrechter. Als trainer of teammanager kost het je al snel een uur per week om bij te houden wie er kan spelen, de opstelling te maken en iedereen op de hoogte te houden.",
          "Een team app lost dit op. Spelers geven zelf hun beschikbaarheid door, je maakt opstellingen in de app en iedereen ziet direct wanneer en waar ze moeten zijn. Minder gedoe, meer voetbal.",
        ],
      },
      {
        heading: "Waar moet je op letten bij een team app?",
        paragraphs: [
          "Niet elke app is geschikt voor amateurvoetbal. De meeste coaches willen geen ingewikkelde software — ze willen iets dat simpel werkt op hun telefoon. Let daarom op: is de app gratis? Werkt het op zowel iPhone als Android? Kunnen spelers snel hun beschikbaarheid doorgeven? En kun je opstellingen maken en delen?",
          "Andere handige functies zijn wedstrijdplanning met automatische import vanuit voetbal.nl, spelerstatistieken bijhouden en trainingsplannen samenstellen. Hoe meer je in één app kunt doen, hoe minder losse tools je nodig hebt.",
        ],
      },
      {
        heading: "Populaire apps vergeleken",
        paragraphs: [
          "Er zijn verschillende apps beschikbaar voor teammanagement in het amateurvoetbal. Spond is populair voor het bijhouden van aanwezigheid en heeft een mooie interface, maar mist specifieke voetbalfuncties zoals opstellingen en wisselschema's. SportEasy biedt veel functies maar zit achter een betaald abonnement voor de meeste features.",
          "Sideline, Teamy en Equipo zijn andere opties die elk hun sterke punten hebben. De keuze hangt af van wat voor jouw team het belangrijkst is: als je puur aanwezigheid wilt bijhouden, werkt vrijwel elke app. Maar als je ook opstellingen wilt maken, wissels wilt plannen en wedstrijden wilt beheren, heb je een completere oplossing nodig.",
        ],
      },
      {
        heading: "MyTeamPlanner: gebouwd voor amateurvoetbal",
        paragraphs: [
          "MyTeamPlanner is specifiek ontworpen voor amateurvoetbalteams. Waar andere apps generiek zijn (hockey, basketbal, voetbal), focust MyTeamPlanner zich volledig op wat voetbalcoaches nodig hebben. Denk aan formaties voor 7v7 en 11v11, wisselschema's met eerlijke speeltijd, en import van je wedstrijdprogramma vanuit voetbal.nl.",
          "Beschikbaarheid bijhouden gaat met één tik. Opstellingen maak je door spelers naar het veld te slepen. En het mooiste: het is helemaal gratis. Geen premium versie, geen verborgen kosten. Binnen 2 minuten heb je je team aangemaakt en kun je de uitnodigingslink delen via WhatsApp.",
        ],
      },
      {
        heading: "Aan de slag met je team",
        paragraphs: [
          "Het overstappen naar een team app hoeft niet ingewikkeld te zijn. Maak een account aan, voeg je spelers toe en deel de uitnodigingslink in de bestaande WhatsApp-groep. Spelers klikken op de link, maken een account aan en zijn direct gekoppeld. Vanaf dat moment kunnen ze zelf hun beschikbaarheid doorgeven.",
          "Tip: begin met één functie, bijvoorbeeld beschikbaarheid. Als het team gewend is, voeg je opstellingen en wedstrijdbeheer toe. Zo voorkom je weerstand en ontdekt iedereen stap voor stap de voordelen.",
        ],
      },
    ],
  },
  {
    slug: "opstelling-maken-voetbal",
    title: "Voetbal opstelling maken en delen (gratis online)",
    description:
      "Opstelling maken voor voetbal: kies een formatie, sleep spelers op het veld en deel de opstelling in de groepsapp. Gratis, voor 11, 8 en 6 tegen 6.",
    date: "2026-04-10",
    readingTime: "5 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Opstellingen maken",
    keywords: [
      "opstelling maken voetbal",
      "voetbal opstelling online",
      "formatie maker",
      "opstelling delen",
      "voetbal lineup maker",
      "opstelling tool gratis",
    ],
    relatedSlugs: ["opstelling-7-tegen-7-voetbal", "wisselschema-jeugdvoetbal", "beste-voetbal-team-app"],
    cta: {
      heading: "Zo ziet je opstelling eruit in de groepsapp",
      text: "Kies een formatie, sleep je spelers op hun plek en deel de opstelling als afbeelding. Met wisselmomenten erbij, zodat iedereen weet wanneer hij speelt.",
      buttonLabel: "Maak je opstelling",
      href: "/tools/opstelling",
      preview: "lineup",
      afterSection: 2,
    },
    sections: [
      {
        heading: "Waarom je opstelling digitaal maken?",
        paragraphs: [
          "Veel trainers schrijven hun opstelling nog op een papiertje of sturen een WhatsApp-bericht met namen. Dat werkt, maar het is foutgevoelig en tijdrovend. Een digitale tool toont je opstelling visueel op een voetbalveld, waardoor spelers direct zien waar ze staan.",
          "Met een online opstelling-tool kun je bovendien eenvoudig wisselen, formaties vergelijken en de opstelling met één klik delen met je hele team. Geen misverstanden meer over wie waar speelt.",
        ],
      },
      {
        heading: "De juiste formatie kiezen",
        paragraphs: [
          "Bij 11 tegen 11 zijn de klassieke formaties 4-3-3, 4-4-2 en 3-5-2. Welke het beste werkt, hangt af van je spelers. Heb je sterke buitenspelers? Dan is 4-3-3 ideaal. Een sterk middenveld? Overweeg 4-4-2 of 3-5-2. In de KNVB-jeugd speelt JO11–JO12 8 tegen 8, met 3-3-1 en 2-3-2 als gangbare formaties; bij 7 tegen 7 zijn 2-3-1 en 3-2-1 het populairst.",
          "Het belangrijkste: kies een formatie die past bij het niveau van je team. Bij de jongste jeugd is ontwikkeling belangrijker dan tactiek. Bij de senioren kun je meer eisen stellen aan positioneel spel.",
        ],
      },
      {
        heading: "Spelers naar het veld slepen",
        paragraphs: [
          "In MyTeamPlanner kies je eerst een formatie, waarna het veld verschijnt met de posities. Vervolgens sleep je beschikbare spelers vanuit de bank naar hun positie. Het systeem laat je alleen spelers zien die beschikbaar zijn voor die wedstrijd — zo maak je nooit per ongeluk een opstelling met afwezige spelers.",
          "Je kunt spelers ook verplaatsen tussen posities door ze over het veld te slepen. Zo experimenteer je snel met verschillende opstellingen totdat je tevreden bent.",
        ],
      },
      {
        heading: "Wisselschema en eerlijke speeltijd",
        paragraphs: [
          "Bij jeugdvoetbal is eerlijke speeltijd essentieel. MyTeamPlanner genereert automatisch een wisselschema zodat elke speler evenveel minuten maakt. Je kunt het schema handmatig aanpassen als je wilt, maar de basis is altijd eerlijk verdeeld.",
          "Het wisselschema toont per helft of kwart wie er in het veld staat en wanneer er gewisseld wordt. Zo heb je tijdens de wedstrijd een duidelijk overzicht en hoef je niet meer te onthouden wie er al gewisseld heeft.",
        ],
      },
      {
        heading: "Opstelling delen met je team",
        paragraphs: [
          "Als je opstelling klaar is, kun je deze als afbeelding delen via WhatsApp of andere apps. Spelers zien een mooie visual van het veld met hun naam op hun positie. Dat is niet alleen praktisch, het motiveert ook — spelers kijken uit naar de wedstrijd als ze hun opstelling zien.",
          "In MyTeamPlanner kun je ook een wedstrijdverslag delen na afloop, met de score, doelpuntenmakers en statistieken. Zo heeft je hele team een compleet overzicht van de wedstrijddag.",
        ],
      },
    ],
  },
  {
    slug: "beschikbaarheid-bijhouden-team",
    title: "Beschikbaarheid bijhouden zonder WhatsApp-chaos",
    description:
      "Beschikbaarheid bijhouden voor je voetbalteam hoeft niet via WhatsApp. Ontdek hoe een team app je uren per week bespaart en hoe spelers met één tik reageren.",
    date: "2026-04-10",
    readingTime: "5 min",
    featureLink: "/features/beschikbaarheid",
    featureLabel: "Beschikbaarheid bekijken",
    keywords: [
      "beschikbaarheid bijhouden",
      "beschikbaarheid team app",
      "voetbal aanwezigheid",
      "wie kan er spelen",
      "beschikbaarheid voetbal",
      "team beschikbaarheid app",
    ],
    relatedSlugs: ["beste-voetbal-team-app", "opstelling-maken-voetbal", "wisselschema-jeugdvoetbal"],
    sections: [
      {
        heading: "Het WhatsApp-probleem",
        paragraphs: [
          "Elke trainer kent het ritueel: op woensdag stuur je in de WhatsApp-groep 'wie kan er zaterdag?' en dan begint het wachten. Sommige spelers reageren meteen, anderen pas vrijdagavond. Tussendoor moet je berichten terugscrollen om te tellen wie er allemaal kan.",
          "En dan zijn er nog de onduidelijke reacties: een duimpje omhoog (beschikbaar?), een 'misschien' zonder verdere uitleg, of iemand die reageert op een ander bericht waardoor je het mist. Als trainer ben je meer tijd kwijt aan het bijhouden van beschikbaarheid dan aan het maken van een trainingsplan.",
        ],
      },
      {
        heading: "Hoe werkt beschikbaarheid in een team app?",
        paragraphs: [
          "Met een team app geven spelers hun beschikbaarheid door met één tik: beschikbaar, afwezig of misschien. De coach ziet een realtime overzicht van het hele team per wedstrijd. Geen berichten tellen, geen herinneringen sturen — de app regelt het.",
          "In MyTeamPlanner opent een speler de app, ziet de komende wedstrijden en tikt op groen (beschikbaar), rood (afwezig) of oranje (misschien). Dat is het. De coach ziet meteen hoeveel spelers er zijn en wie er nog niet heeft gereageerd.",
        ],
      },
      {
        heading: "Voordelen voor de coach",
        paragraphs: [
          "Het grootste voordeel: je hebt op elk moment een actueel overzicht. Op donderdagavond weet je al of je genoeg spelers hebt voor zaterdag. Je kunt vroeg beginnen met je opstelling en hoeft niet meer op vrijdagavond in paniek mensen te bellen.",
          "Daarnaast is de informatie betrouwbaar. Een tik op 'beschikbaar' is een duidelijk antwoord, geen dubbelzinnig berichtje. En als iemand zich bedenkt, wijzigen ze het zelf in de app — jij hoeft niets bij te houden.",
        ],
      },
      {
        heading: "Voordelen voor spelers",
        paragraphs: [
          "Ook spelers profiteren. Ze hoeven niet meer een bericht te typen in een drukke groepsapp. Eén tik is genoeg. Bovendien zien ze direct of er genoeg teamgenoten zijn — dat motiveert om zelf ook snel te reageren.",
          "Spelers zien ook de wedstrijddetails: tegenstander, locatie en verzameltijd. Geen 'hoe laat moeten we er zijn?' berichten meer in de groepsapp. Alles staat overzichtelijk bij elkaar.",
        ],
      },
      {
        heading: "Van WhatsApp naar team app: zo doe je dat",
        paragraphs: [
          "De overstap hoeft niet groot te zijn. Maak een account aan in MyTeamPlanner, voeg je spelers toe en deel de uitnodigingslink in je bestaande WhatsApp-groep. Binnen een paar minuten zijn de eerste spelers gekoppeld.",
          "Gebruik de eerste weken beide systemen naast elkaar als dat nodig is. Zodra de meeste spelers gewend zijn, merk je vanzelf dat de WhatsApp-groep stiller wordt — en dat is precies de bedoeling. Je team communiceert gestructureerder en jij bespaart uren per week.",
        ],
      },
    ],
  },
  {
    slug: "speelvormen-jeugdvoetbal-knvb",
    title: "Speeltijd en veld per leeftijd (KNVB jeugd)",
    description:
      "JO8 en JO9 spelen 2x 20 minuten, JO10 2x 25, JO11 tot en met JO13 2x 30. Alle KNVB-speelvormen met speeltijd, veld en opstelling per leeftijd.",
    date: "2026-11-09",
    readingTime: "4 min",
    featureLink: "/features/opstellingen",
    featureLabel: "Opstellingen maken",
    keywords: [
      "speelvormen jeugdvoetbal",
      "knvb speelvormen pupillen",
      "speeltijd jo13",
      "speeltijd jo11",
      "veld jo8",
      "6 tegen 6 voetbal",
      "8 tegen 8 voetbal",
      "jo11 8 tegen 8",
      "jo9 6 tegen 6",
    ],
    relatedSlugs: ["wisselschema-jeugdvoetbal", "opstelling-maken-voetbal", "opstelling-7-tegen-7-voetbal"],
    cta: {
      heading: "Je 8 tegen 8 klaar om te delen",
      text: "Kies je speelvorm en formatie, vul je spelers in en deel de opstelling als afbeelding in de groepsapp. Gratis en zonder account.",
      buttonLabel: "Maak je opstelling",
      href: "/tools/opstelling/8-tegen-8",
      preview: "lineup",
      afterSection: 2,
    },
    sections: [
      {
        heading: "Het overzicht",
        paragraphs: [
          "De KNVB laat jeugdteams op kleinere velden met minder spelers voetballen, zodat iedereen vaker aan de bal komt. JO8, JO9 en JO10 spelen 6 tegen 6. JO11 en JO12 spelen 8 tegen 8. Vanaf JO13 is het 11 tegen 11 op een heel veld.",
          "Twijfel je over jouw team, kijk dan naar de leeftijdscategorie in de competitie-indeling van je district: die bepaalt de speelvorm, niet het aantal spelers in je selectie.",
        ],
        table: {
          head: ["Leeftijd", "Speelvorm", "Speeltijd", "Veld"],
          rows: [
            ["JO8 en JO9", "6 tegen 6", "2x 20 min", "42,5 x 30 m"],
            ["JO10", "6 tegen 6", "2x 25 min", "42,5 x 30 m"],
            ["JO11 en JO12", "8 tegen 8", "2x 30 min", "64 x 42,5 m"],
            ["JO13", "11 tegen 11", "2x 30 min", "heel veld"],
          ],
        },
      },
      {
        heading: "6 tegen 6: JO8, JO9 en JO10",
        paragraphs: [
          "Een keeper en vijf veldspelers, op een veld van 42,5 bij 30 meter met pupillendoelen van 5 bij 2 meter. JO8 en JO9 spelen 2x 20 minuten, JO10 2x 25 minuten. Halverwege elke helft is er een time-out van maximaal 2 minuten.",
          "Gangbare opstellingen zijn 2-2-1, 1-3-1 en 2-1-2. Met een selectie van acht of negen spelers zitten er steeds twee of drie op de bank, dus een wisselschema is geen overbodige luxe. Maak er een met de wisselschema-tool voor 6 tegen 6.",
        ],
        links: [
          { label: "Wisselschema 6 tegen 6 maken", href: "/tools/wisselschema/6-tegen-6" },
          { label: "Opstelling 6 tegen 6 maken", href: "/tools/opstelling/6-tegen-6" },
          { label: "Oefeningen voor JO8 en JO9", href: "/voetbaloefeningen/leeftijd/jo8-jo9" },
          { label: "Oefeningen voor JO10", href: "/voetbaloefeningen/leeftijd/jo10" },
        ],
      },
      {
        heading: "8 tegen 8: JO11 en JO12",
        paragraphs: [
          "Een keeper en zeven veldspelers, op een veld van 64 bij 42,5 meter met een maat 5-bal. De speeltijd is 2x 30 minuten, met halverwege elke helft een time-out van maximaal 2 minuten. Strafschoppen worden genomen vanaf 9 meter.",
          "De 3-3-1 is de meest gebruikte opstelling; 2-3-2, 2-4-1 en 3-2-2 zijn goede alternatieven. Op de pagina's voor opstelling en wisselschema 8 tegen 8 vind je per formatie wanneer je hem kiest.",
        ],
        links: [
          { label: "Wisselschema 8 tegen 8 maken", href: "/tools/wisselschema/8-tegen-8" },
          { label: "Opstelling 8 tegen 8 maken", href: "/tools/opstelling/8-tegen-8" },
          { label: "Oefeningen voor JO11 en JO12", href: "/voetbaloefeningen/leeftijd/jo11-jo12" },
        ],
      },
      {
        heading: "11 tegen 11: vanaf JO13",
        paragraphs: [
          "Vanaf JO13 spelen teams 11 tegen 11 op een heel veld. JO13 speelt 2x 30 minuten; de speeltijd loopt met de leeftijd op tot 2x 45 minuten bij de senioren.",
          "De overstap van 8 naar 11 spelers is groot: meer ruimte, meer posities en een buitenspelregel die er nu echt toe doet. Begin met een overzichtelijke 4-3-3 of 4-4-2 en geef spelers de tijd om aan de nieuwe posities te wennen.",
        ],
        links: [
          { label: "Wisselschema 11 tegen 11 maken", href: "/tools/wisselschema/11-tegen-11" },
          { label: "Opstelling 11 tegen 11 maken", href: "/tools/opstelling/11-tegen-11" },
          { label: "Oefeningen voor JO13 tot en met JO15", href: "/voetbaloefeningen/leeftijd/jo13-jo15" },
        ],
      },
      {
        heading: "En 7 tegen 7?",
        paragraphs: [
          "7 tegen 7 is geen KNVB-speelvorm voor de jeugd, maar kom je wel tegen bij 7x7-competities voor senioren en veteranen, op toernooien en bij G-voetbal. Daarvoor zijn er aparte pagina's voor opstelling en wisselschema 7 tegen 7.",
        ],
        links: [
          { label: "Opstelling 7 tegen 7 maken", href: "/tools/opstelling/7-tegen-7" },
          { label: "Wisselschema 7 tegen 7 maken", href: "/tools/wisselschema/7-tegen-7" },
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllSlugs(): string[] {
  return blogPosts.map((post) => post.slug);
}
