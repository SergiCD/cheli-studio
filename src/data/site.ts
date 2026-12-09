export const siteContent = {
  owner: {
    fullName: "Cheli",
    shortName: "Cheli",
    role: "Frontend developer",
    specialties: ["Frontend development", "Motion & WebGL", "Web design"],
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
    title: "Cheli — Frontend developer in Barcelona",
    description: "Cheli is a frontend developer in Barcelona with a design background, building React and TypeScript interfaces with motion, 3D and WebGL.",
  },
  hero: {
    kicker: ["Design", "engineer"],
    principle: "React, TypeScript, motion and WebGL, with a designer's eye",
    bioBeforePrivate: "I'm Cheli, a frontend developer working across performance marketing, design and development at",
    bioAfterPrivate: "Outside work I build interactive sites end to end, in React and TypeScript, and I design them too, so nothing gets lost between the idea and the code.",
    privateLabel: "Protected company — enter passcode to reveal",
    headline: ["DESIGNED", "AND BUILT", "END TO END"],
  },
  about: [
    "I build interfaces in React and TypeScript, and I care about how they move: GSAP timelines, WebGL scenes and the small interactions that make a page feel alive. I work in small, reviewed pull requests, with typed code, CI and every breakpoint checked in a real browser.",
    "I come from design and marketing, so I start from the brand and from the person using the page, and I speak the designer's language. AI is part of the toolkit: a fast collaborator, never the author.",
  ],
  list: {
    intro: [
      "I'm Cheli, a frontend developer in Barcelona with a design background. I build React and TypeScript interfaces with motion, 3D and WebGL, and I design what I build, so nothing gets lost between the idea and the code.",
      "By day I work across performance marketing, design and development. The projects below are what I build around it: web apps, interactive experiments, launch landings and brand sites.",
    ],
    switchLabel: "Take the long way: the 3D version",
  },
  media: {
    portrait: "/img/cheli-cantero.webp",
    portraitAlt: "Portrait of Cheli",
    signature: "/img/cheli.svg",
  },
  chapters: {
    web: "Sites I designed and built end to end: React, Astro and GSAP, with WebGL when the idea needs it.",
    development: "Web apps and interactive toys. Open one and play.",
    principles: "How I work, in four habits: two from code, two from design. Each one shows in a real project.",
  },
  principles: [
    {
      title: "Small pull requests, always reviewed",
      body: "One feature per pull request, around 400 lines at most, so a reviewer can read every change. Nothing merges until CI is green.",
      example: "Cheli Vault went up in 19 merged pull requests",
      href: "https://github.com/SergiCD/cheli-vault/pulls?q=is%3Apr+is%3Amerged",
    },
    {
      title: "Check it in a real browser",
      body: "Every section is checked at desktop, tablet and phone size, with keyboard and reduced motion, before the next one starts. AI speeds that loop up; the final call stays mine.",
      example: "Unta'l went up one section at a time",
      href: "https://untal.vercel.app/",
    },
    {
      title: "Find what only this brand has",
      body: "Before any layout I look for the one sign nobody else can use. Everything else on the page is built around it.",
      example: "PaiPai is built around the character 派",
      href: "https://paipai-toy.vercel.app/",
    },
    {
      title: "One strong moment per section",
      body: "Motion has to say something about the subject. If it would work on any other site, it goes.",
      example: "MSI 2025 opens with the trophy, not a fade",
      href: "https://lol-msi-2025.vercel.app/",
    },
  ],
  contact: {
    // Closing lines of the 3D page: a sign-off, not a call to get in touch.
    headline: ["THANKS FOR", "SCROLLING", "THIS FAR"],
    locationLabel: "BARCELONA · SPAIN",
    socials: [
      { label: "LINKEDIN", href: "https://www.linkedin.com/in/sergi-cantero-diaz/" },
      { label: "GITHUB", href: "https://github.com/SergiCD" },
    ],
  },
} as const;
