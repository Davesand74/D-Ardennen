import type { Waypoint } from '@/types';

// Authored 2026-05-13, revised same day after schedule clarification:
// 'Dardennen tot huis' - 15.3 km, +339/-119 m, one-way from the western
// Belgian Ardennes (Theux / La Reid area) to a holiday rental, late
// afternoon departure. Seven waypoints, weighted toward the final climb
// where energy needs propping up. Seasonal content tuned for mid-May:
// wild garlic (daslook) in bloom, tadpoles in still water, fresh beech.

export const day1Waypoints: Waypoint[] = [
  {
    id: 'vertrek',
    name: 'Vertrek',
    lat: 50.5582167,
    lon: 5.8970267,
    triggerRadiusM: 75,
    approxKm: 0,
    description:
      'Het begin van het weekend. Schoenen aan, water gevuld, telefoons op ' +
      'vliegtuigmodus. Vijftien kilometer naar het vakantiehuis.',
    challenges: [
      {
        type: 'photo',
        id: 'vertrek-startfoto',
        prompt:
          'Maak een startfoto: iedereen erop, rugzakken aan, frisse ' +
          'gezichten. Aan het eind vergelijken we deze met de finishfoto.',
        points: 3,
      },
      {
        type: 'group',
        id: 'vertrek-belofte',
        prompt:
          'Iedereen noemt een ding dat hij/zij vandaag wil zien, horen of ' +
          'doen. Onthoud die van een ander - we controleren ze bij het huis.',
        points: 2,
      },
    ],
  },
  {
    id: 'de-beek',
    name: 'De Beek - het laagste punt',
    lat: 50.541865,
    lon: 5.91183,
    triggerRadiusM: 50,
    approxKm: 2.6,
    description:
      'Hier zit de bodem van de tocht - 253 meter, het laagste punt van de ' +
      'dag. Daarna gaat het langzaam weer omhoog. Beek, modder, koel water ' +
      'onder het bladerdak. Mei: nieuwe bladeren, bloeiende daslook, ' +
      'kikkervisjes.',
    challenges: [
      {
        type: 'spot',
        id: 'beek-waterdier',
        prompt:
          'Vind iets dat leeft in of bij het water - kikkervisjes in een ' +
          'stille plas, waterloper, libelle, of een visje als je geluk hebt. ' +
          'Hou je twee minuten stil en kijk. Wijs het aan een ander aan.',
        points: 5,
      },
      {
        type: 'puzzle',
        id: 'beek-daslook',
        prompt:
          'Op de vochtige bosbodem groeit een plant met witte sterretjes ' +
          'als bloemen en brede groene blaadjes. Pluk een blaadje en wrijf ' +
          'het tussen je vingers. Waar ruikt het naar?',
        answer: 'knoflook',
        hint: 'Iets dat in spaghetti bolognese hoort. De plant heet daslook.',
        points: 4,
      },
      {
        type: 'photo',
        id: 'beek-modderschoen',
        prompt:
          'Maak een foto van de modderigste schoen van de groep. Eervolle ' +
          'vermelding voor wie hem niet kan reinigen voor we aankomen.',
        points: 2,
      },
    ],
  },
  {
    id: 'open-bos-vier-km',
    name: 'Vier-en-een-halve kilometer',
    lat: 50.54032,
    lon: 5.934,
    triggerRadiusM: 75,
    approxKm: 4.5,
    description:
      'Een rustig stuk om de oren even het werk te laten doen in plaats ' +
      'van de ogen. Diep ademhalen, schouders los, niemand hoeft iets te ' +
      'zeggen.',
    challenges: [
      {
        type: 'group',
        id: 'bos-drie-geluiden',
        prompt:
          'Iedereen doet de ogen een minuut dicht. Daarna noemt elk persoon ' +
          'drie verschillende geluiden die hij/zij hoorde. Geen herhalingen ' +
          'tussen de spelers.',
        points: 5,
      },
      {
        type: 'spot',
        id: 'bos-vogel-of-veer',
        prompt:
          'Vind een vogel of een veer. Een veer telt ook als je hem mag ' +
          'meenemen tot het volgende waypoint.',
        points: 4,
      },
    ],
  },
  {
    id: 'middagstop',
    name: 'Het Vieruurtje - halverwege',
    lat: 50.53074,
    lon: 5.95337,
    triggerRadiusM: 60,
    approxKm: 7.0,
    description:
      'Zeven kilometer gehad, acht te gaan. Het is rond vieren - koek, ' +
      'fruit, water bijvullen, schoenen even uit als de sokken het ' +
      'overleven. De echte klim begint na deze stop.',
    challenges: [
      {
        type: 'group',
        id: 'middag-stoplunch',
        prompt:
          'Eet je snack zonder telefoon in de hand. Wie als eerste de ' +
          'telefoon pakt, wast vanavond af. Eerlijk spelen.',
        points: 5,
      },
      {
        type: 'puzzle',
        id: 'middag-helft-rekenen',
        prompt:
          'We zijn op 7,0 km. De totale tocht is 15,3 km. Hoeveel kilometer ' +
          'hebben we nog te gaan? (een decimaal)',
        answer: '8.3',
        hint: 'Gewoon aftrekken. Een cijfer achter de komma.',
        points: 3,
      },
      {
        type: 'photo',
        id: 'middag-lunchtafereel',
        prompt:
          'Maak een foto van de snack-set-up. Koek, banaan, drinkbus, wat ' +
          'dan ook. Vanaf boven werkt het best.',
        points: 2,
      },
    ],
  },
  {
    id: 'het-klimt',
    name: 'Het Klimt',
    lat: 50.51036,
    lon: 5.95747,
    triggerRadiusM: 50,
    approxKm: 9.5,
    description:
      'Hier begint het echt omhoog te gaan - 358 meter nu, 541 op het ' +
      'hoogste punt. Anderhalf a twee uur klimmen, afhankelijk van het ' +
      'tempo. Tijd om er een spel van te maken.',
    challenges: [
      {
        type: 'group',
        id: 'klim-stappentelling',
        prompt:
          'Schat hoeveel stappen jij nodig hebt naar het volgende waypoint. ' +
          'Iedereen zegt een getal. Tel er een hardop, de rest in stilte. ' +
          'Wie het dichtst zit wint.',
        points: 6,
      },
      {
        type: 'puzzle',
        id: 'klim-hoogteverschil',
        prompt:
          'We staan op 358 m. Het hoogste punt vandaag is 541 m. Hoeveel ' +
          'meter moeten we nog stijgen?',
        answer: '183',
        hint: 'Twee getallen, een aftrekking, een driecijferig antwoord.',
        points: 4,
      },
      {
        type: 'spot',
        id: 'klim-mos-of-paddenstoel',
        prompt:
          'Vind mos of een paddenstoel op een omgevallen boom. Niet ' +
          'aanraken, niet plukken - alleen kijken en aanwijzen.',
        points: 4,
      },
    ],
  },
  {
    id: 'de-stille-helling',
    name: 'De Stille Helling',
    lat: 50.49797,
    lon: 5.98103,
    triggerRadiusM: 60,
    approxKm: 12.0,
    description:
      'Hier wordt het steiler. Nog ruim twee kilometer klimmen tot het ' +
      'hoogste punt. Praten gaat moeilijk, lopen wordt makkelijker als je ' +
      'tellen iets te doen geeft.',
    challenges: [
      {
        type: 'group',
        id: 'helling-woordketting',
        prompt:
          'Woordketting: persoon 1 zegt een woord, persoon 2 zegt een woord ' +
          'dat begint met de laatste letter, enzovoort. Geen plaatsnamen. ' +
          'Hou het vol tot de volgende bocht.',
        points: 5,
      },
      {
        type: 'puzzle',
        id: 'helling-raadsel',
        prompt:
          'Raadsel: ik heb takken, een kruin maar geen haar, en ik draag ' +
          'soms een nest maar leg geen ei. Wat ben ik?',
        answer: 'boom',
        hint: 'Je bent er nu door honderden omringd.',
        points: 4,
      },
      {
        type: 'photo',
        id: 'helling-uitzicht',
        prompt:
          'Maak een foto vooruit, in de richting waar we heen lopen. Geen ' +
          'mensen op de foto - alleen het pad.',
        points: 3,
      },
    ],
  },
  {
    id: 'het-hoogste-punt',
    name: 'Het Hoogste Punt',
    lat: 50.483658,
    lon: 5.9878,
    triggerRadiusM: 50,
    approxKm: 14.25,
    description:
      'Vijfhonderd-eenenveertig meter - het dak van de dag. Vanaf hier nog ' +
      'ruim een kilometer over de bergrug naar het vakantiehuis. Even ' +
      'stilstaan, ademen, en kijken waar we vandaan kwamen.',
    challenges: [
      {
        type: 'photo',
        id: 'top-groepsfoto',
        prompt:
          'Groepsfoto op de top. Iedereen erop, armen omhoog of gekke pose ' +
          '- naar keuze. Deze gaat naast de startfoto.',
        points: 5,
      },
      {
        type: 'group',
        id: 'top-terugkijken',
        prompt:
          'Iedereen noemt het mooiste moment van vandaag, in een zin. Geen ' +
          'klagen, geen blaren, alleen het mooiste.',
        points: 4,
      },
      {
        type: 'puzzle',
        id: 'top-eind-rekenen',
        prompt:
          'We zijn op 14,25 km. Het einde is op 15,35 km. Hoeveel meter ' +
          'moet je nog lopen?',
        answer: '1100',
        hint: 'Een kilometer is duizend meter. Reken in honderden.',
        points: 3,
      },
    ],
  },
];

export const day2Waypoints: Waypoint[] = [];
