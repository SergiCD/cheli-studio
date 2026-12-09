// Criterio: en miniatura van los proyectos de marca propia (concepto e identidad nuestros);
// las webs sobre marcas existentes van al índice de texto de debajo.
// Miniaturas: láminas generadas con scripts/thumbnails.mjs. `stack` se muestra al pasar el ratón.
// Capítulo 01 · Web design. Comparten datos con la capa WebGL (WorkImageLayers),
// que dibuja cada imagen sobre su `.work-image` en el mismo orden que este array.
export const webProjects = [
  {
    title: "Unta’l Bakery",
    year: "2025",
    href: "https://untal.vercel.app/",
    image: "/work/cheli/untal-bakery.webp",
    stack: ["Astro", "GSAP", "Lenis"],
    imageAlt: "Unta’l, brand and website for a bakery and specialty café in Gràcia, Barcelona",
    fit: "cover",
    kind: "Brand site",
  },
  {
    // Pieza de portfolio no comercial (ilustración y animación de inspiración asiática).
    title: "Ershari",
    year: "2025",
    href: "https://ershari.vercel.app/",
    image: "/work/cheli/ershari.webp",
    stack: ["React", "TypeScript", "WebGL fluid"],
    imageAlt: "Ershari, landing for an illustration and animation portfolio, with an animated mask in WebGL smoke",
    fit: "cover",
    kind: "Portfolio landing",
  },
  {
    // Excepción al criterio: marca existente (Riot Games), pero va en la rejilla junto a Unta'l por peso visual.
    title: "MSI 2025",
    year: "2025",
    href: "https://lol-msi-2025.vercel.app/",
    image: "/work/cheli/msi-2025.webp",
    stack: ["Astro", "TypeScript", "GSAP"],
    imageAlt: "MSI 2025, a visual recap of the League of Legends Mid-Season Invitational and Gen.G's back-to-back title",
    fit: "cover",
    kind: "Event recap",
  },
  {
    // Excepción al criterio, como MSI: marca existente (Nintendo), material gráfico usado con permiso.
    title: "Ocarina of Time",
    year: "2025",
    href: "https://ocarina-remake.vercel.app/",
    image: "/work/cheli/ocarina.webp",
    stack: ["JavaScript", "GSAP", "Canvas & Web Audio"],
    imageAlt: "The Legend of Zelda: Ocarina of Time, cinematic launch landing for Nintendo Switch 2. Artwork © Nintendo",
    fit: "cover",
    kind: "Launch landing",
  },
  {
    // La web en Vercel tiene autenticación: la miniatura se captura desde el proyecto en local.
    title: "Ongumi",
    year: "2026",
    href: "https://ongumi.vercel.app/",
    image: "/work/cheli/ongumi.webp",
    stack: ["React", "TypeScript", "WebGL shaders"],
    imageAlt: "Ongumi, landing page for a fictional music streaming app",
    fit: "cover",
    kind: "Landing page",
  },
  {
    // Excepción al criterio, como MSI y Ocarina: personaje de Kuaishou, concepto no oficial con créditos.
    title: "PaiPai",
    year: "2024",
    href: "https://paipai-toy.vercel.app/",
    image: "/work/cheli/paipai.webp",
    stack: ["Astro", "GSAP", "Lenis"],
    imageAlt: "PaiPai, an unofficial brand landing for Kuaishou's designer vinyl toy: a poster hero with the 派 character",
    fit: "cover",
    kind: "Brand landing",
  },
] as const;

/** Alias usado por la capa WebGL. */
export const projects = webProjects;

// Capítulo 02 · Apps. Se muestran como objetos en un panel, con imagen DOM (sin WebGL).
export const appProjects = [
  {
    title: "StickIt",
    year: "2025",
    href: "https://stick-it-sandy.vercel.app/",
    image: "/work/cheli/stick-it.webp",
    stack: ["React", "React Router", "Drag & drop"],
    imageAlt: "StickIt post-it web application desk",
    summary: "A cork board on a cosy desk for pinning ideas as post-its.",
    kind: "Web app",
  },
  {
    title: "Jelly Dice",
    year: "2026",
    href: "https://jelly-dice.vercel.app/",
    image: "/work/cheli/jelly-dice.webp",
    stack: ["React", "Three.js", "Rapier physics"],
    imageAlt: "Jelly Dice interactive material and chance experiment",
    summary: "An experiment in matter and chance: pick a material, roll the dice.",
    kind: "Interactive toy",
  },
  {
    title: "Cheli Vault",
    year: "2026",
    href: "https://cheli-vault.vercel.app/",
    image: "/work/cheli/cheli-vault.webp",
    stack: ["React", "TypeScript", "Vitest"],
    imageAlt: "Cheli Vault, a grid of interactive components: a card swap, a ring stamp and a rolling counter",
    summary: "My library of interactive components, fonts and resources, built in small reviewed pull requests.",
    kind: "Component library",
  },
  {
    // Not deployed yet: the card opens the public repo.
    title: "Budget Control",
    year: "2026",
    href: "https://github.com/SergiCD/budget-control",
    image: "/work/cheli/budget-control.webp",
    stack: ["React", "IndexedDB", "Zustand"],
    imageAlt: "Budget Control on a phone: December's spending as liquid-glass bubbles, one per category",
    summary: "A mobile-first expense and subscription tracker built around liquid-glass bubbles with physics.",
    kind: "Web app",
    status: "WIP",
    cta: "View the code",
  },
] as const;

// Índice editorial del capítulo Web design, debajo de la rejilla de capturas.
// En la 3D se resuelve con color y tipografía; en la lista, `image` se muestra al pasar el ratón.
export const additionalProjects = [
  {
    title: "Pocket Beasts",
    displayTitle: "POCKET BEASTS",
    year: "2024",
    href: "https://jollybeast-collector-three.vercel.app/",
    image: "/work/cheli/pocket-beasts.webp",
    kind: "Collectible card shop",
    description: "JollyBeast's collectible card brand and shop: card sets, checklists and drops.",
    tags: ["React", "React Router", "GSAP"],
    accent: "#3a47a8",
    ink: "#f6f6f0",
  },
  {
    title: "Popeye",
    displayTitle: "POPEYE",
    year: "2024",
    href: "https://popeye-mag-site.vercel.app/",
    image: "/work/cheli/popeye.webp",
    kind: "Magazine web concept",
    description: "An editorial web concept for a city-culture magazine: independent print, everyday details and personal style.",
    tags: ["JavaScript", "Vite", "Editorial layout"],
    accent: "#345d50",
    ink: "#f7f3e8",
  },
  {
    // Salió de la rejilla al entrar PaiPai (noviembre de 2026).
    title: "Suela",
    displayTitle: "SUELA",
    year: "2023",
    href: "https://suelasite-seven.vercel.app/",
    image: "/work/cheli/suela.webp",
    kind: "Brand concept",
    description: "A sneaker and street culture brand concept: identity, drops and the site that carries them.",
    tags: ["HTML", "CSS", "JavaScript"],
    accent: "#1b1a17",
    ink: "#f6f6f0",
  },
  {
    title: "Holo Archive",
    displayTitle: "HOLO ARCHIVE",
    year: "2024",
    href: "https://pokemon-web-wheat.vercel.app/tcg",
    image: "/work/cheli/holo-archive.webp",
    kind: "90s-style collector’s site",
    description: "A trading card collection presented as a personal homepage from the late 90s.",
    tags: ["Astro", "CSS", "Retro web"],
    accent: "#e8b93f",
    ink: "#11110f",
  },
  {
    title: "World Cup 2026",
    displayTitle: "WORLD CUP 2026",
    year: "2026",
    href: "https://cheli-cup.vercel.app/",
    image: "/work/cheli/world-cup-2026.webp",
    kind: "Prediction game",
    description: "A private prediction game for friends and colleagues: follow the tournament, open packs and climb the leaderboard.",
    tags: ["React", "PostgreSQL", "Tailwind"],
    accent: "#b8902f",
    ink: "#11110f",
  },
] as const;

// The list page opens with these, in this order; every other project goes under "More projects".
// The 3D page keeps the arrays above as they are (its WebGL layer follows their order).
// Stacks follow one formula: core · data or back end (or language) · what makes it special.
export const listFeatured = ["MSI 2025", "Jelly Dice", "Budget Control", "Ershari", "Ongumi", "Unta’l Bakery", "World Cup 2026"];
// Already on the list as its own padlock row, so it is not repeated among the projects.
export const listHidden = ["Cheli Vault"];
