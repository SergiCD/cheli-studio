export const siteContent = {
  owner: {
    fullName: "Cheli",
    shortName: "Cheli",
    role: "Web designer & developer",
    specialties: ["Web design", "Brand design", "Development"],
    experience: "3 years",
  },
  brand: {
    primary: "CHELI",
    suffix: ".DEV",
  },
  location: {
    city: "Barcelona",
    code: "BCN",
    timeZone: "Europe/Madrid",
  },
  meta: {
    title: "Cheli — Web designer & developer in Barcelona",
    description: "Cheli is a web designer and developer in Barcelona who starts every website from the brand and builds immersive sites end to end, motion and code included.",
  },
  hero: {
    kicker: ["Brand-led", "web design"],
    principle: "Brand, motion and code in one pair of hands",
    bioBeforePrivate: "I'm Cheli, working across performance marketing, design, and development at",
    bioAfterPrivate: "Outside work, I design websites from the brand up and build them myself, so nothing gets lost between the idea and the code.",
    privateLabel: "Protected company — enter passcode to reveal",
    headline: ["BRANDS YOU", "CAN SCROLL", "THROUGH"],
  },
  about: [
    "Every website I make starts with the brand: its name, its colours, its character and the way it moves. The site is where all of that comes alive.",
    "Then I build it myself. I come from marketing and product, so I design for the person who scrolls the site, not only for the one who signs it off. AI is part of the toolkit: a fast collaborator, never the author.",
  ],
  list: {
    intro: [
      "I'm Cheli, a web designer and developer based in Barcelona. Every website I make starts from the brand: its name, its colours, its character and the way it moves. I design and develop everything myself, bringing ideas to life through code, interaction and motion, so nothing gets lost between the concept and the final experience.",
      "By day I work across performance marketing, design and development. The rest of the time goes into the projects below: brand sites, launch landings, unofficial concepts for brands I like and small interactive toys.",
    ],
    switchLabel: "Take the long way: the 3D version",
  },
  media: {
    portrait: "/img/cheli-cantero.webp",
    portraitAlt: "Portrait of Cheli",
    signature: "/img/cheli.svg",
  },
  chapters: {
    web: "Brands turned into websites. Identity, motion and code, designed and built by the same hands.",
    development: "Small tools and interactive toys I code for fun. Open one and play.",
    principles: "How a brand becomes a website, in four habits. Each one left a mark on a real project.",
  },
  principles: [
    {
      title: "Find what only this brand has",
      body: "Before any layout I look for the one sign nobody else can use. Everything else on the page is built around it.",
      example: "PaiPai is built around the character 派",
      href: "https://paipai-toy.vercel.app/",
    },
    {
      title: "Build a section, look, refine",
      body: "Every section is checked at desktop and phone size and reviewed before the next one starts. Small loops, no big reveal at the end.",
      example: "Unta'l went up one section at a time",
      href: "https://untal.vercel.app/",
    },
    {
      title: "One strong moment per section",
      body: "Motion has to say something about the subject. If it would work on any other site, it goes.",
      example: "MSI 2025 opens with the trophy, not a fade",
      href: "https://lol-msi-2025.vercel.app/",
    },
    {
      title: "AI speeds me up, I decide",
      body: "I use it for code, cut-outs and missing views. The brief, the taste and the final call stay mine.",
      example: "PaiPai's missing 360° views were generated, then measured and fixed by hand",
      href: "https://paipai-toy.vercel.app/",
    },
  ],
  contact: {
    headline: ["GOT A BRAND?", "LET'S GIVE IT", "A WEBSITE"],
    locationLabel: "BARCELONA · SPAIN",
    socials: [
      { label: "LINKEDIN", href: "https://www.linkedin.com/in/sergi-cantero-diaz/" },
      { label: "GITHUB", href: "https://github.com/SergiCD" },
    ],
  },
} as const;
