import jesperPortrait from '../assets/images/jesper_portrait_lineart_1798324836523.jpg';

export interface EditorialPillar {
  number: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  kind?: 'work' | 'education';
}

export const PROFILE = {
  name: 'Jesper Ferskov',
  monogram: 'JF',
  location: 'Nordsjælland, Danmark',

  email: 'jesper@ferskov.dk',
  linkedinUrl: 'https://www.linkedin.com',

  portraitSrc: jesperPortrait,
  portraitAlt:
    'Sort/hvid stregtegning af Jesper Ferskov med briller, kort skæg og vest med hætte',

  nav: {
    skipToContent: 'Spring til indhold',
    links: [
      { id: 'om-mig', label: 'Om mig', href: '#om-mig' },
      { id: 'erfaring', label: 'Erfaring', href: '#erfaring' },
      { id: 'kontakt', label: 'Kontakt', href: '#kontakt' },
    ],
    ctaLabel: 'Skriv til mig',
    menuOpen: 'Åbn menu',
    menuClose: 'Luk menu',
  },

  hero: {
    kicker: 'Nordsjælland, Danmark · Bygningssnedker & kommerciel erfaring',
    headline: 'Praktisk præcision. Kommercielt overblik.',
    subcopy:
      'Med en faglig baggrund, der spænder fra strategisk Key Account Management til faglært håndværker, deler jeg her en lidt mere personlig vinkel på mit kommercielle overblik og min praktiske præcision.',
    portraitAnnotation: 'Hej, jeg er Jesper',
    primaryAction: 'Læs min historie',
  },

  about: {
    index: '01',
    heading: 'Om mig',
    marginalNote: 'Fra kommercielt ansvar til faglært håndværk i Nordsjælland.',
    paragraphs: [
      'Da corona ramte i 2019/2020, gik det hårdt ud over mange virksomheder og kostede job over hele linjen. Trods modvinden var jeg flere gange tæt på at lande min næste kommercielle rolle – men midt i samtalerne kunne jeg mærke, at det ikke føltes rigtigt længere. Det var ingen nem erkendelse, men det blev starten på et fagligt sporskifte midt i livet fra Key Account Manager til faglært bygningssnedker.',
      'Beslutningen krævede ærlighed over for både mig selv og mine nærmeste. Familien var med på, at det betød en midlertidig økonomisk nedgang, budgettet kom på slankekur, og med et rente- og afdragsfrit familielån kunne de fire års uddannelse hænge sammen. For mange er det svært at slippe en faglig identitet, man har bygget op over mange år – og det er helt menneskeligt. Min erfaring er dog, at hvis man tør lægge den identitet på hylden for en stund, kan det åbne for en ny retning, der tilføjer endnu en dimension til ens samlede faglighed.',
      'For mig er forandringer og kriser midlertidige; de kræver mod, beslutsomhed og viljen til selv at række ud til dem, der kan hjælpe én videre. Det, jeg tager med fra +30 år på arbejdsmarkedet og en baggrund i salg og relationsarbejde, er tålmodighed, evnen til at lytte, beslutsomhed og en enkel regel om integritet: Det, jeg siger, er også det, jeg gør.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Integritet i praksis',
        description:
          'Tillid og sympati er et grundvilkår for bæredygtige relationer. Det, jeg siger, er også det, jeg gør.',
      },
      {
        number: '02',
        title: 'Ro når presset stiger',
        description:
          '30 års ballast fra arbejdsmarkedet giver overblik og handlekraft, når en deadline nærmer sig.',
      },
      {
        number: '03',
        title: 'Kriser er midlertidige',
        description:
          'Forandring er nødvendig for at udvikle sig. Det kræver mod og ærlighed – men det kan lade sig gøre at genopfinde sig selv.',
      },
    ] as EditorialPillar[],
  },

  experience: {
    index: '02',
    heading: 'Erfaring & meritter',
    intro:
      'Et kronologisk overblik over vejen fra detailhandel, salgscoaching og nøglekunder til faglært bygningssnedker.',
    items: [
      {
        id: 'nob-snedker',
        period: '2021 – nu',
        title: 'Bygningssnedker',
        organization: 'N.O.B Snedker & Tømrer · Nordsjælland',
        kind: 'work',
      },
      {
        id: 'unord-uddannelse',
        period: '2021 – 2024',
        title: 'Faglært bygningssnedker',
        organization: 'U/NORD',
        kind: 'education',
      },
      {
        id: 'nent-kam',
        period: '2015 – 2020',
        title: 'Key Account Manager',
        organization: 'Nordic Entertainment Group',
        kind: 'work',
      },
      {
        id: 'viasat-retail-2009',
        period: '2009 – 2015',
        title: 'Account Manager, Retail',
        organization: 'Viasat A/S',
        kind: 'work',
      },
      {
        id: 'viasat-salgscoach',
        period: '2007 – 2009',
        title: 'Account Manager / Salgscoach',
        organization: 'Viasat A/S',
        kind: 'work',
      },
      {
        id: 'viasat-retail-2003',
        period: '2003 – 2007',
        title: 'Account Manager, Retail',
        organization: 'Viasat A/S',
        kind: 'work',
      },
      {
        id: 'fona',
        period: '1998 – 2003',
        title: 'Assistant Store Manager',
        organization: 'FONA A/S',
        kind: 'work',
      },
    ] as TimelineItem[],
    additionalNote:
      'Udvalgte kurser & baggrund: ScotWork (Negotiation Skills, 2018), FranklinCovey (Presentation Technique 2016), dansk/engelsk samt nordisk forståelse;',
  },

  contact: {
    index: '03',
    heading: 'Vil du sige hej eller vende en idé?',
    subcopy:
      'Skriv endelig en kort besked eller ræk ud på LinkedIn. Jeg tager altid gerne en uformel snak med folk i mit netværk.',
    sendEmailLabel: 'Åben mail',
    copyEmailLabel: 'Kopiér mail',
    copiedEmailLabel: 'Kopieret',
    linkedinLabel: 'LinkedIn',
    backToTop: 'Til toppen',
    copyright: '© Jesper Ferskov',
  },
} as const;
