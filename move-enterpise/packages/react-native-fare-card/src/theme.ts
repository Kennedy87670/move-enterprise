export const fareCardTheme = {
  colors: {
    ink: "#11211F",
    paper: "#F5F1E8",
    accent: "#D96C06",
    positive: "#217A55",
    warning: "#A44417",
    muted: "#6B736E",
    line: "#D8D1C3"
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 24
  },
  radius: {
    sm: 10,
    md: 18,
    lg: 28
  }
} as const;

export type FareCardTheme = typeof fareCardTheme;
