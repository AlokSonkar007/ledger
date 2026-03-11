export const getThemeVars = (dark) => ({
  bg:            dark ? "#121110" : "#F6F3EE",
  bgCard:        dark ? "#1C1A17" : "#FFFFFF",
  bgSidebar:     dark ? "#161412" : "#FFFFFF",
  textPrimary:   dark ? "#EDE8E0" : "#1A1714",
  textSecondary: dark ? "#8A8278" : "#6B6258",
  textMuted:     dark ? "#5A5450" : "#9E9890",
  border:        dark ? "#2A2620" : "#E6E2DA",
  accent:        dark ? "#D4A07A" : "#C8906A",
  accentLight:   dark ? "#261C14" : "#F5EDE4",
  accentDark:    dark ? "#E8B890" : "#A8704A",
  green:         dark ? "#6AAF8A" : "#3A8C6A",
  greenLight:    dark ? "#182814" : "#E6F2EC",
  red:           dark ? "#D07060" : "#C05040",
  redLight:      dark ? "#2A1412" : "#F5E6E4",
  blue:          dark ? "#6A8CAF" : "#3A6C9E",
  blueLight:     dark ? "#14202C" : "#E6EEF5",
  shadow:        dark
    ? "0 2px 12px rgba(0,0,0,0.4)"
    : "0 1px 3px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.05)",
});
