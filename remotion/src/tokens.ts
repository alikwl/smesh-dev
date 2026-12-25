export const tokens = {
  cream: "#F3E7DC",
  creamDeep: "#E9DACB",
  paper: "#FFFBF7",
  navy: "#0B1220",
  navyRaised: "#131D31",
  navyHeader: "#0F1728",
  navyLine: "rgba(243, 231, 220, 0.14)",
  navyLineSoft: "rgba(243, 231, 220, 0.08)",
  crimson: "#D91E2A",
  crimsonSoft: "rgba(217, 30, 42, 0.16)",
  creamInk: "#F3E7DC",
  creamMuted: "rgba(243, 231, 220, 0.72)",
  navyMuted: "rgba(11, 18, 32, 0.86)",
  metaGray: "#6B7280",
  sans: '"Plus Jakarta Sans", sans-serif',
  serif: '"Playfair Display", serif',
  mono: '"JetBrains Mono", monospace',
} as const;

export const FPS = 30;
export const LEAD_IN = 0.4;

export const SPRING_WHIP = { damping: 18, stiffness: 190, mass: 0.85 } as const;
export const SPRING_POP = { damping: 15, stiffness: 220, mass: 0.7 } as const;
export const SPRING_MASCOT = { damping: 13, stiffness: 210, mass: 0.78 } as const;
