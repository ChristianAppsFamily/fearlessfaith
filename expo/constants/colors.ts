const base = {
  primary: "#C1121F",
  primaryLight: "rgba(193, 18, 31, 0.08)",
  primaryMedium: "rgba(193, 18, 31, 0.85)",
  white: "#FFFFFF",
  textPrimary: "#1A1A1A",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  border: "#E5E7EB",
  shadow: "#000000",
  streak: "#D97706",
  streakBg: "rgba(217, 119, 6, 0.1)",
  success: "#059669",
};

const light = {
  ...base,
  background: "#F8F7F4",
  card: "#FFFFFF",
  text: "#1A1A1A",
  accent: "#C1121F",
  tint: "#C1121F",
  tabIconDefault: "#9CA3AF",
  tabIconSelected: "#C1121F",
};

const dark = {
  ...base,
  background: "#121212",
  card: "#1E1E1E",
  textPrimary: "#F5F5F5",
  textSecondary: "#A3A3A3",
  textMuted: "#737373",
  border: "#2E2E2E",
  text: "#F5F5F5",
  accent: "#E63946",
  tint: "#E63946",
  tabIconDefault: "#737373",
  tabIconSelected: "#E63946",
  white: "#1E1E1E",
};

export type ColorPalette = typeof light & {
  primary: string;
  background: string;
  card: string;
  text: string;
  accent: string;
};

export const customThemes: Record<
  string,
  { light: Partial<ColorPalette>; dark: Partial<ColorPalette>; label: string }
> = {
  default: { light: {}, dark: {}, label: "Default" },
  ocean: {
    label: "Ocean Blue",
    light: {
      background: "#E8F4FC",
      accent: "#1A7FB5",
      tint: "#1A7FB5",
      tabIconSelected: "#1A7FB5",
      primary: "#1A7FB5",
    },
    dark: {
      background: "#0D2137",
      accent: "#4DA6D9",
      tint: "#4DA6D9",
      tabIconSelected: "#4DA6D9",
      primary: "#4DA6D9",
    },
  },
  sunset: {
    label: "Sunset Glow",
    light: {
      background: "#FFF0E6",
      accent: "#E8652A",
      tint: "#E8652A",
      tabIconSelected: "#E8652A",
      primary: "#E8652A",
    },
    dark: {
      background: "#2A1810",
      accent: "#F4845F",
      tint: "#F4845F",
      tabIconSelected: "#F4845F",
      primary: "#F4845F",
    },
  },
  forest: {
    label: "Forest Green",
    light: {
      background: "#EDF5ED",
      accent: "#2D6A4F",
      tint: "#2D6A4F",
      tabIconSelected: "#2D6A4F",
      primary: "#2D6A4F",
    },
    dark: {
      background: "#1B2E1B",
      accent: "#52B788",
      tint: "#52B788",
      tabIconSelected: "#52B788",
      primary: "#52B788",
    },
  },
  royal: {
    label: "Royal Purple",
    light: {
      background: "#F3EEF8",
      accent: "#7B2CBF",
      tint: "#7B2CBF",
      tabIconSelected: "#7B2CBF",
      primary: "#7B2CBF",
    },
    dark: {
      background: "#1A1025",
      accent: "#C77DFF",
      tint: "#C77DFF",
      tabIconSelected: "#C77DFF",
      primary: "#C77DFF",
    },
  },
};

export function getAppColors(
  isDarkMode: boolean,
  customThemeId: string = "default",
): ColorPalette {
  const palette = isDarkMode ? dark : light;
  const theme = customThemes[customThemeId] ?? customThemes.default;
  const overrides = isDarkMode ? theme.dark : theme.light;
  return { ...palette, ...overrides } as ColorPalette;
}

const defaultPalette = getAppColors(false, "default");

const Colors = {
  ...defaultPalette,
  light: {
    text: defaultPalette.textPrimary,
    background: defaultPalette.background,
    tint: defaultPalette.primary,
    tabIconDefault: defaultPalette.tabIconDefault,
    tabIconSelected: defaultPalette.tabIconSelected,
  },
};

export default Colors;
