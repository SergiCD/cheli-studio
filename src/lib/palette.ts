// Single source of truth for the colours used inside WebGL shaders and 3D materials.
// CSS-side tokens live in src/styles/app.css (html:root / html.dark) and should stay in sync.
export const palette = {
  // Lime family: the one accent of the identity
  lime: "#c0fe04",
  limeDeep: "#8fc400",
  limeSoft: "#e6ff9e",
  sage: "#a3ad8c",
  // Neutrals (slightly green-tinted so they sit with the lime)
  paper: "#f6f6f0",
  ink: "#0e0f0b",
  white: "#ffffff",
  // Hero fluid background
  fluidLight: { background: "#f6f6f0", vignette: "#dcf58a", output: "#f3f6ea" },
  fluidDark: { background: "#2f4200", vignette: "#050603", output: "#141b05" },
  keyLight: "#f3ffd9",
} as const;
