export const STARSHIP_URL = "https://store.steampowered.com/app/4680720/STARSHIP_BLOOPERS/";
export const STARSHIP_ART =
  "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/4680720/cd31c5e9bd574849a056073c164e3551d9e5c4ec/capsule_616x353.jpg?t=1792438302";
const GITHUB_URL = "https://github.com/sheebtron";

export type Project = {
  title: string;
  badge: string;
  description: string;
  tags: string;
  /** Cards without a link show `status` instead. */
  link?: { url: string; label: string };
  status?: string;
  art:
    | { type: "image"; src: string; alt: string; light?: boolean }
    | { type: "video" }
    | { type: "library" }
    | { type: "crowdplay" }
    | { type: "ai" };
};

export const projects: Project[] = [
  {
    title: "Lockedn Studio",
    badge: "STUDIO · FOUNDER",
    description:
      "Marketing and creative studio helping game studios and tech companies grow through content, paid media and launch strategy.",
    tags: "BRANDING · CONTENT · GROWTH",
    link: { url: "https://www.lockedn.gg/", label: "Visit Lockedn Studio" },
    art: { type: "image", src: "/images/lockedn-site.png", alt: "Lockedn Studio website" },
  },
  {
    title: "Service Connected",
    badge: "WEB APP · CO-FOUNDER",
    description:
      "A veteran-built platform helping veterans explore benefits and navigate VA claims.",
    tags: "VETERANS · GOVTECH · WEB APP",
    link: { url: "https://www.serviceconnected.app/", label: "Visit Service Connected" },
    art: {
      type: "image",
      src: "/images/service-connected-site.png",
      alt: "Service Connected website",
      light: true,
    },
  },
  {
    title: "Big Dumb Games",
    badge: "GAME STUDIO · CO-FOUNDER",
    description:
      "An independent game studio creating playful, physics-driven multiplayer experiences made for sharing.",
    tags: "INDIE STUDIO · CO-FOUNDER / CEO",
    link: { url: "https://www.bigdumbgames.com/", label: "Visit Big Dumb Games" },
    art: { type: "image", src: "/images/big-dumb-games-site.png", alt: "Big Dumb Games website" },
  },
  {
    title: "Starship Bloopers",
    badge: "GAME · IN DEVELOPMENT",
    description:
      "A chaotic co-op space survival game from Big Dumb Games, with planned CrowdPlay features for interactive streaming.",
    tags: "CO-OP · SPACE SURVIVAL · STEAM",
    link: { url: STARSHIP_URL, label: "View Starship Bloopers on Steam" },
    art: { type: "image", src: STARSHIP_ART, alt: "Starship Bloopers game artwork" },
  },
  {
    title: "Uppies",
    badge: "GAME · IN DEVELOPMENT",
    description:
      "A game in development about a tiny jumping spider who joins you as you explore and build a little life together.",
    tags: "INDIE GAME · CREATIVE DEVELOPMENT",
    status: "IN DEVELOPMENT",
    art: {
      type: "image",
      src: "/images/tiktok/video-5-clear.png",
      alt: "Shelby introducing her spider game",
    },
  },
  {
    title: "Private Library Management System",
    badge: "SOFTWARE · PRIVATE PROJECT",
    description: "A private library management project.",
    tags: "SOFTWARE · PRIVATE LIBRARY",
    status: "PRIVATE",
    art: { type: "library" },
  },
  {
    title: "Tank Deck",
    badge: "SOFTWARE · STREAM DECK",
    description:
      "An animated aquarium for Elgato Stream Deck with creatures, feeding, tank cleaning and saved tanks.",
    tags: "STREAM DECK · ANIMATION · NODE.JS",
    link: { url: GITHUB_URL, label: "View Shelby's GitHub" },
    art: { type: "video" },
  },
  {
    title: "CrowdPlay API",
    badge: "SOFTWARE · IN DEVELOPMENT",
    description:
      "A planned live viewer API designed to let streaming audiences interact with Starship Bloopers in real time.",
    tags: "LIVE STREAMING · INTERACTIVE · API",
    link: { url: STARSHIP_URL, label: "View Starship Bloopers on Steam" },
    art: { type: "crowdplay" },
  },
  {
    title: "AI Workflow Tooling",
    badge: "SOFTWARE · IN DEVELOPMENT",
    description:
      "Automated workflows and AI tooling in development with TypeScript, Claude Code and Cursor.",
    tags: "TYPESCRIPT · AI · AUTOMATION",
    link: { url: GITHUB_URL, label: "View Shelby's GitHub" },
    art: { type: "ai" },
  },
];
