// Profile blocks of the list page: skills, background, languages and the Cheli Vault link.
// Logos: gilbarbara/logos (CC0), simple-icons for WebGL (CC0) and vscode-icons for SQL (MIT),
// saved once under public/img/skills. They are trademarks of their owners.

// Order of the stack rows on the list page: the front end first, design last.
export const skillGroups = ["Frontend", "Motion", "3D", "Backend", "Tools", "Design"] as const;

export type Skill = {
  name: string;
  group: (typeof skillGroups)[number];
  icon: string;
  // Width:height of the logo; from 1.8 up it is a wordmark and is drawn smaller.
  ratio: number;
  // Dark marks that would vanish on the dark theme; flipped to light there, keeping their hue.
  ink?: boolean;
};

// Ordered by what the profile sells: design first, then the front-end core, motion and 3D, back end and tools.
export const skills: readonly Skill[] = [
  { name: "Figma", group: "Design", icon: "/img/skills/figma.svg", ratio: 0.67 },
  { name: "React", group: "Frontend", icon: "/img/skills/react.svg", ratio: 1.12 },
  { name: "TypeScript", group: "Frontend", icon: "/img/skills/typescript.svg", ratio: 1 },
  { name: "JavaScript", group: "Frontend", icon: "/img/skills/javascript.svg", ratio: 1 },
  { name: "Astro", group: "Frontend", icon: "/img/skills/astro.svg", ratio: 0.79, ink: true },
  { name: "Tailwind CSS", group: "Frontend", icon: "/img/skills/tailwindcss.svg", ratio: 1.67 },
  { name: "GSAP", group: "Motion", icon: "/img/skills/gsap.svg", ratio: 2.69, ink: true },
  { name: "WebGL", group: "3D", icon: "/img/skills/webgl.svg", ratio: 2.33, ink: true },
  { name: "Node.js", group: "Backend", icon: "/img/skills/nodejs.svg", ratio: 0.89 },
  { name: "PHP", group: "Backend", icon: "/img/skills/php.svg", ratio: 1.9 },
  { name: "Laravel", group: "Backend", icon: "/img/skills/laravel.svg", ratio: 0.98 },
  { name: "PostgreSQL", group: "Backend", icon: "/img/skills/postgresql.svg", ratio: 0.98 },
  { name: "Git & GitHub", group: "Tools", icon: "/img/skills/git.svg", ratio: 1 },
  { name: "Vercel", group: "Tools", icon: "/img/skills/vercel.svg", ratio: 1.14, ink: true },
];

// CEFR scale, A1 (1) to C2 (6); a native language fills the whole bar.
export const levels = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

export const languages = [
  { name: "Català", code: "ca", greeting: "Hola", level: "Native" },
  { name: "Castellano", code: "es", greeting: "Hola", level: "Native" },
  { name: "English", code: "en", greeting: "Hello", level: "B1" },
  { name: "Deutsch", code: "de", greeting: "Hallo", level: "A1" },
] as const;

// Work and studies, newest first. The current company is left unnamed on purpose.
export const background = [
  { title: "Performance Marketing & Web Manager", place: "Full time, Barcelona", years: "2025 – now" },
  { title: "Web Designer", place: "Same company", years: "2024 – 2025" },
  { title: "Web App Development (DAW)", place: "Institut Pedralbes, Barcelona", years: "2021 – 2023" },
  { title: "Independent Designer", place: "Freelance, 3D and websites", years: "2020 – 2022" },
] as const;

export const vault = {
  title: "Cheli Vault",
  description: "My library of interactive components, fonts and resources.",
  cta: "Open the vault",
  href: "https://cheli-vault.vercel.app/",
} as const;
