/** Verified business facts, copied from stigix.net on 16 December 2026. */
export const site = {
  name: "STIGIX",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://stigix.net",
  tagline: "Custom Sports Apparel",
  email: "sales@Stigix.com",
  phone: "905-204-6114",
  phoneHref: "tel:+19052046114",
};

/** Proposed campaign copy from the brief. Not existing brand slogans: needs client approval. */
export const campaign = {
  hero: "Performance. Without compromise.",
  heroSub: "Premium sportswear engineered for movement, crafted for identity.",
  reveal: "Engineered for the game. Designed for more.",
  team: "Your team. Your identity. Your legacy.",
};

export const SIZES = ["Small", "Medium", "Large", "XL", "XXL", "XXXL"];
export const ALL_SIZES = ["XSmall", ...SIZES];

/** The 13 standard colors listed on the Fabrics & Colors page. Hex values are screen approximations. */
export const COLOURS = [
  { name: "Black", hex: "#1a1a1a" },
  { name: "Red", hex: "#c8202f" },
  { name: "Pure White", hex: "#ffffff" },
  { name: "Off White", hex: "#ece9e0" },
  { name: "Navy Blue", hex: "#12234a" },
  { name: "Royal Blue", hex: "#1440b8" },
  { name: "Light Blue", hex: "#35a9dc" },
  { name: "Grey", hex: "#808285" },
  { name: "Light Green", hex: "#6cc04a" },
  { name: "Dark Green", hex: "#156b3a" },
  { name: "Maroon", hex: "#7c1c2b" },
  { name: "Yellow", hex: "#fccb16" },
  { name: "Dark Yellow", hex: "#e8a317" },
];

export const swatchHex = (n: string) => COLOURS.find((c) => c.name === n)?.hex ?? "#f5601a";
/** Black or white, whichever reads better on the given hex. */
export const readable = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.3 ? "#171717" : "#ffffff";
};
