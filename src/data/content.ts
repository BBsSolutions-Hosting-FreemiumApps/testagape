// ============================================================================
// PLACEHOLDERS — vervang dit blok door de echte praktijkgegevens.
// Ook te vinden in: index.html (JSON-LD), public/llms.txt, public/sitemap.xml
// ============================================================================

export const site = {
  name: 'Agape',
  tagline: 'Acupunctuur & holistische zorg',
  city: 'Amsterdam',
  url: 'https://bbssolutions-hosting-freemiumapps.github.io/testagape/',
  address: {
    street: 'Voorbeeldstraat 12',
    postalCode: '1011 AB',
    city: 'Amsterdam',
    country: 'NL',
  },
  phone: { display: '020 – 123 4567', tel: '+31201234567' },
  mobile: { display: '06 – 12 34 56 78', tel: '+31612345678' },
  email: 'hallo@agape.nl',
  kvk: '12345678',
  btw: 'NL001234567B01',
  hours: [
    { days: 'Ma – Vr', time: '09:00 – 18:00' },
    { days: 'Za', time: '10:00 – 16:00 (op afspraak)' },
    { days: 'Zo', time: 'gesloten' },
  ],
}

export const navLinks = [
  { href: '#aanpak', label: 'Aanpak' },
  { href: '#behandelingen', label: 'Behandelingen' },
  { href: '#over', label: 'Over ons' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'Veelgestelde vragen' },
]

export const hero = {
  eyebrow: 'Acupunctuurpraktijk · Amsterdam Centrum',
  titleA: 'Voel je weer',
  titleEm: 'thuis',
  titleB: 'in je lijf.',
  sub: 'Bij Agape werken we met naalden, warmte en kruiden aan balans — in een rustige praktijk waar jij centraal staat. Eerste consult binnen één week.',
  ctaPrimary: { label: 'Plan een eerste consult', href: `tel:${site.phone.tel}` },
  ctaSecondary: { label: 'Bekijk behandelingen', href: '#behandelingen' },
  stats: [
    { value: '12+', label: 'jaar ervaring' },
    { value: '2.400+', label: 'behandelingen gegeven' },
    { value: '4,9/5', label: 'uit 180+ reviews' },
  ],
}

export const marqueeItems = [
  'Acupunctuur',
  'Cupping',
  'Moxa',
  'Kruidenadvies',
  'Hara-massage',
  'Burn-out herstel',
  'Pijnverlichting',
  'Slaap & stress',
  'Zwangerschapszorg',
]

export const approach = {
  label: '01 — Aanpak',
  title: 'Geen standaard traject. Wel een plan dat bij jou past.',
  steps: [
    {
      n: '01',
      title: 'Kennismaken',
      text: 'Eerste consult van 60 minuten: we luisteren, stellen vragen en stellen een behandelplan op maat samen. Je weet meteen waar je aan toe bent.',
    },
    {
      n: '02',
      title: 'Behandelen',
      text: 'Daarna wekelijks een rustige sessie van 45 minuten. Naalden, moxa of cupping — steeds wat jouw lijf op dat moment nodig heeft.',
    },
    {
      n: '03',
      title: 'Voeden',
      text: 'Tussen de afspraken door krijg je kruidenadvies en kleine leefstijltips, zodat het effect van de behandeling langer doorwerkt.',
    },
  ],
}

export type Service = {
  icon: 'Sparkles' | 'CircleDot' | 'Flame' | 'Leaf' | 'Hand' | 'ShieldPlus'
  name: string
  desc: string
  meta: string
}

export const services = {
  label: '02 — Behandelingen',
  title: 'Zes manieren waarop we je lijf weer in balans brengen.',
  items: [
    {
      icon: 'Sparkles',
      name: 'Acupunctuur',
      desc: 'Fijne naalden op specifieke punten laten je energie (qi) weer stromen. Werkt bij pijn, stress, slaapproblemen en meer.',
      meta: '45 min · vanaf € 65',
    },
    {
      icon: 'CircleDot',
      name: 'Cupping',
      desc: 'Zachte vacuümkommen maken gespannen spieren los en herstellen de doorbloeding. Heerlijk na een lange werkweek.',
      meta: '30 min · vanaf € 55',
    },
    {
      icon: 'Flame',
      name: 'Moxa',
      desc: 'De warmte van bijvoetkruid verdrijft koude en vermoeidheid uit het lijf. Diep ontspannend.',
      meta: '20 min · vanaf € 45',
    },
    {
      icon: 'Leaf',
      name: 'Kruidenadvies',
      desc: 'Chinese kruidenformules op maat, afgestemd op jouw constitutie en klachten. Ook als ondersteuning tussen sessies door.',
      meta: '30 min · vanaf € 40',
    },
    {
      icon: 'Hand',
      name: 'Hara-massage',
      desc: 'Een rustige massage van de buik (hara) — het centrum van je energie. Kalmeert het zenuwstelsel direct.',
      meta: '30 min · € 50',
    },
    {
      icon: 'ShieldPlus',
      name: 'Preventieve zorg',
      desc: 'Seizoensgebonden behandelingen om je weerstand op peil te houden en klachten vóór te zijn.',
      meta: '45 min · vanaf € 60',
    },
  ] as Service[],
}

export const practitioner = {
  label: '03 — Over de behandelaar',
  name: 'Sanne de Vries',
  role: 'Gediplomeerd acupuncturist',
  bio: 'Sanne studeerde Traditionele Chinese Geneeskunde en werkte zes jaar in een multidisciplinaire kliniek. Sinds 2019 runt ze Agape: klein, persoonlijk en met tijd voor elk verhaal.',
  credentials: [
    'Opleiding Traditionele Chinese Geneeskunde (2013)',
    'Lid van de Nederlandse Vereniging voor Acupunctuur (NVA)',
    'Geregistreerd bij RBCZ',
    '12+ jaar klinische ervaring',
  ],
  quote: '“Ieder lijf zoekt zijn eigen balans. Mijn werk is om die te horen.”',
}

export const reviews = {
  label: '04 — Reviews',
  title: 'Wat anderen zeggen.',
  aggregate: { value: '4,9', max: '5', count: '180+ reviews' },
  items: [
    {
      quote: 'Na maandenlang migraine hielp acupunctuur bij Agape binnen vier sessies. Sanne neemt echt de tijd voor je.',
      name: 'Marloes',
      place: 'Amsterdam-West',
    },
    {
      quote: 'Rustige praktijk, geen gedoe. Je merkt gewoon dat het werkt — mijn rug is soepeler dan in jaren.',
      name: 'Joris',
      place: 'Amsterdam-Oost',
    },
    {
      quote: 'De combinatie van naalden en kruidenadvies heeft mijn slaap enorm verbeterd. Ik slaap weer door.',
      name: 'Aicha',
      place: 'Amsterdam Nieuw-West',
    },
  ],
}

export const faq = {
  label: '05 — Veelgestelde vragen',
  title: 'Alles wat je wilt weten vóór je eerste afspraak.',
  items: [
    {
      q: 'Doet acupunctuur pijn?',
      a: 'De meeste mensen voelen een licht tintelend of warm gevoel. De naalden zijn veel dunner dan bij de huisarts — pijn is eerder uitzondering dan regel.',
    },
    {
      q: 'Hoeveel behandelingen heb ik nodig?',
      a: 'Dat verschilt per persoon en per klacht. Vaak merk je na 3 tot 4 sessies al verschil; chronische klachten vragen wat langer. Na het intakegesprek geven we een eerlijke inschatting.',
    },
    {
      q: 'Wordt acupunctuur vergoed door mijn zorgverzekering?',
      a: 'Acupunctuur wordt door de meeste aanvullende pakketten geheel of gedeeltelijk vergoed. Check je polis, of vraag het ons — we denken graag mee.',
    },
    {
      q: 'Kan ik acupunctuur combineren met medicatie van mijn arts?',
      a: 'In de meeste gevallen prima. Vermeld je medicatie altijd tijdens de intake; bij twijfel overleggen we met je huisarts.',
    },
    {
      q: 'Wat neem ik mee naar de eerste afspraak?',
      a: 'Neem een identiteitsbewijs mee, je polisgegevens en een lijstje van je huidige medicatie. Draag losse, comfortabele kleding.',
    },
    {
      q: "Kan ik ook 's avonds of in het weekend?",
      a: 'We werken op afspraak: op werkdagen tot 18:00 uur en op zaterdag. Bel of mail voor een moment dat jou uitkomt.',
    },
  ],
}

export const contact = {
  label: '06 — Contact',
  title: 'Klaar voor de eerste stap?',
  sub: 'Bel ons of stuur een bericht — je hoort binnen één werkdag terug. Liever direct boeken? Dat kan telefonisch het snelst.',
  disclaimer: 'Agape vervangt geen huisartsenzorg. Bij acute klachten neem je altijd contact op met je huisarts of bel je 112.',
}
