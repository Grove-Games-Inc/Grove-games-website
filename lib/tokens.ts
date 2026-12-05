export const colors = {
  primary: {
    forestBlack: "#0B130D",
    nightCanopy: "#0D0F0C",
    deepGrove: "#18271A",
    earthSoil: "#140F0B",
    antiqueGold: "#E4BE70",
    rootGlow: "#FFD486",
    rootAmber: "#C98A3A",
    mossStroke: "#8D9E5C",
    ivoryWhite: "#F5F3EB",
    mutedSage: "#92998C",
    borderSage: "#9A9C8E",
  },
  heritage: {
    forestGreen: "#214B3D",
    sindoorRed: "#922E24",
    marigold: "#E3A52E",
    heritageIvory: "#F4E5C6",
    indigo: "#242B3D",
  },
} as const;

export const viewports = {
  referenceDesktop: { width: 1536, height: 864 },
  desktop: 1440,
  tabletLandscape: 1024,
  tablet: 768,
  mobile: 390,
} as const;
