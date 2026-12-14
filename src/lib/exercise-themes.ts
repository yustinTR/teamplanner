import type { FaqItem } from "@/lib/exercise-guides";
import { EXERCISES_BASE_PATH, exerciseSlug } from "@/lib/public-exercises";
import type { Exercise } from "@/types";

/**
 * Theme pages under `/voetbaloefeningen/thema/<slug>`: editorial pages for
 * searches the category anchors on the hub do not answer ("voetbaloefeningen
 * thuis", "positiespel oefeningen"). The copy lives here, like the format
 * pages, because it is SEO text rather than exercise data the app edits.
 */

export interface ThemeItem {
  name: string;
  text: string;
}

export interface ThemeSection {
  heading: string;
  paragraphs?: string[];
  items?: ThemeItem[];
}

export interface ExerciseTheme {
  slug: string;
  /** Breadcrumb and link label. */
  label: string;
  h1: string;
  /** Kept within about 48 characters; the site adds " | MyTeamPlanner". */
  title: string;
  metaDescription: string;
  intro: string;
  /** Library exercises shown on the page: whole categories plus named exercises. */
  categories: string[];
  extraSlugs: string[];
  listHeading: string;
  listIntro: string;
  sections: ThemeSection[];
  faq: FaqItem[];
}

export const EXERCISE_THEMES: ExerciseTheme[] = [
  {
    slug: "thuis",
    label: "Oefeningen voor thuis",
    h1: "Voetbaloefeningen voor thuis",
    title: "Voetbaloefeningen voor thuis: 10 oefeningen",
    metaDescription:
      "Tien voetbaloefeningen voor thuis, in de tuin of op straat: alleen met een bal, een muur en een paar flessen. Plus een schema van twintig minuten.",
    intro:
      "Een speler die thuis tien minuten per dag met de bal speelt, gaat sneller vooruit dan met alleen de teamtraining. Je hebt geen veld of team nodig: een bal, een muur en een paar flessen of schoenen als pionnen zijn genoeg. Hieronder staan tien oefeningen die een speler alleen kan doen, een schema om er een korte training van te maken en tips voor ouders.",
    categories: [],
    extraSlugs: [
      "muur-pass-oefening",
      "ping-pong-passing",
      "penalty-training",
      "dribbelen-en-passeren",
      "afwerken-na-dribbel",
      "ladder-oefening-speed-ladder",
      "intervalsprints-met-bal",
      "shuttle-runs-heen-en-terug",
    ],
    listHeading: "Met een maatje of een klein groepje",
    listIntro:
      "Speelt er een broertje, zus, ouder of teamgenoot mee? Deze oefeningen uit de oefeningenbank werken al met twee tot vier spelers.",
    sections: [
      {
        heading: "Tien oefeningen die je alleen kunt doen",
        items: [
          {
            name: "Passen tegen de muur",
            text: "Speel de bal om en om met links en rechts tegen een muur of schutting en neem hem eerst aan voor je terugspeelt. Tel hoe vaak het in een minuut lukt en probeer dat record te verbeteren.",
          },
          {
            name: "Direct tegen de muur",
            text: "Dezelfde oefening, maar nu zonder aannemen: de bal komt terug en gaat meteen weer tegen de muur. Ga dichterbij staan als het niet lukt, verder weg als het te makkelijk wordt.",
          },
          {
            name: "Hooghouden",
            text: "Begin met bal laten stuiten, een keer raken, weer laten stuiten. Lukt dat tien keer, haal dan het stuiten eruit. Wissel af tussen links, rechts, dij en hoofd.",
          },
          {
            name: "Slalom tussen flessen",
            text: "Zet vijf flessen, schoenen of stenen op een rij, een meter uit elkaar. Dribbel er heen met de binnenkant en terug met de buitenkant van je voet, steeds met kleine tikjes.",
          },
          {
            name: "Kappen en draaien",
            text: "Dribbel naar een lijn, maak een actie en ga de andere kant op: binnenkant kap, buitenkant kap, onder de bal door met de zool (Cruijff-draai). Tien keer per draai, met allebei je voeten.",
          },
          {
            name: "Tikken op de bal",
            text: "Tik om en om met je linker- en rechterzool op de bal, zo snel als je kunt zonder dat de bal wegrolt. Dertig seconden tikken, dertig seconden rust, vijf keer.",
          },
          {
            name: "Zooltrekken in een vierkant",
            text: "Leg vier schoenen in een vierkant van twee bij twee meter. Trek de bal met je zool langs elke zijde, eerst met rechts, dan met links. Zo leer je de bal dicht bij je houden.",
          },
          {
            name: "Mikken op een vak",
            text: "Plak met tape een vak op de muur of gebruik een opening in de schutting. Schiet tien keer met links en tien keer met rechts en tel hoeveel ballen erin gaan.",
          },
          {
            name: "Aannemen uit de lucht",
            text: "Gooi de bal omhoog en neem hem aan met je voet, dij of borst, zodat hij binnen een stap voor je blijft liggen. Gooi steeds wat hoger.",
          },
          {
            name: "Sprintjes met bal",
            text: "Leg twee markeringen tien meter uit elkaar. Dribbel zo snel mogelijk heen, draai, en loop rustig terug. Zes keer, met een korte pauze tussendoor.",
          },
        ],
      },
      {
        heading: "Zo maak je er een training van twintig minuten van",
        paragraphs: [
          "Begin met vijf minuten balgevoel: tikken op de bal en zooltrekken, zodat je warm wordt zonder te sprinten. Doe daarna tien minuten techniek met twee oefeningen, bijvoorbeeld passen tegen de muur en de slalom. Sluit af met vijf minuten iets wat je leuk vindt, zoals mikken op een vak of hooghouden, en houd je record bij.",
          "Drie keer per week twintig minuten werkt beter dan één keer een uur. Kies elke week één oefening die nog lastig is en herhaal die tot hij lukt.",
        ],
      },
      {
        heading: "Binnen, in de tuin of op straat",
        paragraphs: [
          "Binnen werkt een zachte bal of een tennisbal het best: tikken op de bal, zooltrekken en hooghouden kunnen in een gang of op zolder. Buiten kies je een muur zonder ramen en een plek waar de bal niet de straat op rolt. Een kleinere bal, maat 3 of een tennisbal, maakt de oefeningen moeilijker en dus beter voor je techniek.",
        ],
      },
      {
        heading: "Voor ouders: zo help je zonder te coachen",
        paragraphs: [
          "Je hoeft geen voetbalkennis te hebben om te helpen. Speel de bal terug, tel de herhalingen en houd records bij op een papiertje aan de koelkast. Laat de trainer de techniek uitleggen; jouw taak is dat het leuk blijft en dat je kind merkt dat het beter wordt.",
        ],
      },
    ],
    faq: [
      {
        question: "Hoe kan ik thuis beter worden in voetbal?",
        answer:
          "Speel elke dag kort met de bal: passen tegen de muur, dribbelen tussen flessen en hooghouden. Tien tot twintig minuten per dag levert meer op dan één lange sessie per week.",
      },
      {
        question: "Welke voetbaloefeningen kun je alleen doen?",
        answer:
          "Passen tegen de muur, hooghouden, slalom tussen flessen, kappen en draaien, tikken op de bal, zooltrekken, mikken op een vak, aannemen uit de lucht en sprintjes met bal. Je hebt alleen een bal en een muur nodig.",
      },
      {
        question: "Kun je binnen voetballen oefenen?",
        answer:
          "Ja, met een zachte bal of tennisbal. Tikken op de bal, zooltrekken en hooghouden passen in een gang of op zolder en zijn goed voor je balgevoel.",
      },
      {
        question: "Hoe vaak moet een jeugdspeler thuis trainen?",
        answer:
          "Drie tot vijf keer per week twintig minuten is genoeg naast de teamtraining. Belangrijker dan de duur is dat het leuk blijft, dus laat je kind zelf een oefening kiezen.",
      },
    ],
  },
  {
    slug: "positiespel",
    label: "Positiespel",
    h1: "Positiespel oefeningen",
    title: "Positiespel oefeningen voor je voetbaltraining",
    metaDescription:
      "Positiespel oefeningen van 3 tegen 1 tot 5 tegen 5 met zones: waar je op let, hoe groot het vak is en welke vorm past bij welke leeftijd.",
    intro:
      "In een positiespel houdt een team de bal in de ploeg tegen een kleiner aantal tegenstanders. Spelers leren aanspeelbaar staan, kijken voor ze de bal krijgen en snel afspelen. Hieronder lees je waar je op let, hoe groot je het vak maakt en welke vorm past bij welke leeftijd, met de positiespellen uit de oefeningenbank.",
    categories: ["positiespel"],
    extraSlugs: ["rondo-4-tegen-2", "positiespel-5-tegen-2"],
    listHeading: "Positiespel en rondo's uit de oefeningenbank",
    listIntro: "Van een rondo voor pupillen tot positiespel met zones voor senioren, elk met opzet, coachingspunten en variaties.",
    sections: [
      {
        heading: "Wat is positiespel?",
        paragraphs: [
          "Bij positiespel speelt een team in overtal, bijvoorbeeld 4 tegen 2 of 4 tegen 4 met twee extra spelers die altijd meedoen met het team aan de bal. Het doel is de bal zo lang mogelijk in de ploeg te houden of een aantal passes achter elkaar te halen. Een rondo is de eenvoudigste vorm: spelers staan rond een vak en een of twee spelers in het midden proberen de bal te onderscheppen.",
          "Positiespel lijkt op de wedstrijd, omdat spelers steeds moeten kiezen waar ze gaan staan. Daardoor leer je er meer van dan van een passvorm in een vaste lijn.",
        ],
      },
      {
        heading: "Waar let je op?",
        items: [
          { name: "Maak het veld groot", text: "spelers aan de bal staan breed en diep, zodat de verdedigers veel moeten lopen." },
          { name: "Sta open", text: "neem de bal aan met de voet die het verst van de tegenstander is en draai je lichaam naar het veld." },
          { name: "Kijk voor je de bal krijgt", text: "een speler die al weet waar hij heen speelt, heeft maar één of twee keer raken nodig." },
          { name: "Maak driehoeken", text: "de speler aan de bal heeft steeds twee mogelijkheden om af te spelen." },
          { name: "Direct druk na balverlies", text: "wie de bal verliest, jaagt meteen terug. Zo train je omschakelen gratis mee." },
        ],
      },
      {
        heading: "Welke vorm past bij welke leeftijd?",
        items: [
          {
            name: "JO8 tot en met JO10",
            text: "begin met 3 tegen 1 of 4 tegen 1 in een ruim vak van 10 bij 10 meter, zonder beperking van het aantal keer raken. Tel hardop het aantal passes.",
          },
          {
            name: "JO11 en JO12",
            text: "4 tegen 2 en 3 tegen 3 met een vaste extra speler in het midden. Laat spelers voor het eerst nadenken over waar ze staan als de bal aan de andere kant is.",
          },
          {
            name: "JO13 tot en met JO19",
            text: "4 tegen 4 plus twee kaatsers, positiespel met zones en met doelmannen aan de korte kanten. Beperk het aantal keer raken tot twee om het tempo omhoog te krijgen.",
          },
          {
            name: "Senioren",
            text: "positiespel met vaste punten of een aanvalslijn, zodat het team na het bezit ook moet doorspelen naar voren. Werkt goed bij wisselende opkomst, omdat je de aantallen makkelijk aanpast.",
          },
        ],
      },
      {
        heading: "Hoe groot maak je het vak?",
        paragraphs: [
          "Als vuistregel: hoe jonger of minder ervaren de spelers, hoe groter het vak. Voor een rondo 4 tegen 2 is 10 bij 10 meter een goed begin, voor 3 tegen 3 plus één ongeveer 15 bij 15 meter, voor 4 tegen 4 plus twee 20 bij 25 meter en voor 5 tegen 5 met zones 25 bij 30 meter. Gaat de bal te vaak verloren, maak het vak dan groter of voeg een extra speler toe; lukt alles, maak het kleiner of beperk het aantal keer raken.",
        ],
      },
    ],
    faq: [
      {
        question: "Wat is het verschil tussen een rondo en positiespel?",
        answer:
          "Een rondo is een positiespel in zijn eenvoudigste vorm: spelers staan aan de buitenkant van een vak en een of twee verdedigers staan in het midden. Bij positiespel bewegen alle spelers door het vak en zijn er vaak extra spelers, zones of doeltjes.",
      },
      {
        question: "Hoe groot moet een vak voor positiespel zijn?",
        answer:
          "Ongeveer 10 bij 10 meter voor een rondo 4 tegen 2 en 20 bij 25 meter voor 4 tegen 4 plus twee. Maak het groter bij jongere spelers en kleiner als het te makkelijk gaat.",
      },
      {
        question: "Vanaf welke leeftijd kun je positiespel trainen?",
        answer:
          "Al bij JO8 en JO9, met een eenvoudige vorm als 3 tegen 1 in een ruim vak. Vaste posities en zones komen vanaf JO11 en JO12, als het team 8 tegen 8 speelt.",
      },
      {
        question: "Hoe lang duurt een positiespel in de training?",
        answer:
          "Tien tot vijftien minuten, in blokken van twee tot drie minuten met korte rust ertussen. Wissel de verdedigers na elk blok, of zodra ze de bal veroveren.",
      },
    ],
  },
];

export function themePath(slug: string): string {
  return `${EXERCISES_BASE_PATH}/thema/${slug}`;
}

export function getExerciseTheme(slug: string): ExerciseTheme | undefined {
  return EXERCISE_THEMES.find((t) => t.slug === slug);
}

function inTheme(theme: ExerciseTheme, exercise: Exercise): boolean {
  return theme.categories.includes(exercise.category) || theme.extraSlugs.includes(exerciseSlug(exercise.title));
}

/** Library exercises for a theme: named exercises first, in the order listed, then whole categories. */
export function exercisesForTheme(exercises: Exercise[], theme: ExerciseTheme): Exercise[] {
  const named = theme.extraSlugs
    .map((slug) => exercises.find((e) => exerciseSlug(e.title) === slug))
    .filter((e): e is Exercise => e !== undefined);
  const rest = exercises.filter((e) => theme.categories.includes(e.category) && !named.includes(e));
  return [...named, ...rest];
}

/** Themes an exercise belongs to, for links back from the exercise page. */
export function themesForExercise(exercise: Exercise): ExerciseTheme[] {
  return EXERCISE_THEMES.filter((t) => inTheme(t, exercise));
}
