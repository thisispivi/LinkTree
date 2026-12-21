import type en from "@/i18n/en.json";

export type Category = keyof typeof en.categories;

export const categoryColors: Record<Category, string> = {
  work: "#ee548c",
  projects: "#fc8b59",
  aiGenerated: "#4ade80",
  deprecated: "#9ca3af",
};

export type ScreenKind = "desktop" | "phone" | "widget";

interface Screen {
  src: string;
  kind: ScreenKind;
  width: number;
}

export interface Project {
  key: keyof typeof en.projects.items;
  liveUrl?: string;
  sourceUrl?: string;
  logo: string;
  categories: Category[];
  colors: {
    primary: string;
    background: string[];
  };
  stack: string[];
  screens: Screen[];
}

const screen = (
  folder: string,
  name: string,
  kind: ScreenKind = "desktop",
  width = kind === "phone" ? 780 : 1920
): Screen => ({ src: `/projects/${folder}/screens/${name}.webp`, kind, width });
const logo = (folder: string, file = "logo.svg") =>
  `/projects/${folder}/logos/${file}`;

export const projects: Project[] = [
  {
    key: "travelMap",
    liveUrl: "https://map.pivi.dev/",
    categories: ["projects"],
    sourceUrl: "https://github.com/thisispivi/TravelMap",
    logo: logo("TravelMap"),
    colors: {
      primary: "#ea4335",
      background: ["#ea4335", "#5d9cec", "#a0d468"],
    },
    stack: ["React", "TypeScript", "Vite", "MapLibre", "Python", "Docker"],
    screens: [
      screen("TravelMap", "statistics"),
      screen("TravelMap", "man-united"),
      screen("TravelMap", "trips-mobile", "phone"),
    ],
  },
  {
    key: "boardGamesTracker",
    liveUrl: "https://demo.boardgames.pivi.dev/",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/BoardGamesTracker",
    logo: logo("BoardGamesTracker"),
    colors: {
      primary: "#2f9e7f",
      background: ["#2f9e7f", "#ff9d73", "#18594b"],
    },
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Tailwind CSS",
      "Docker Compose",
    ],
    screens: [
      screen("BoardGamesTracker", "statistics"),
      screen("BoardGamesTracker", "collection"),
      screen("BoardGamesTracker", "dashboard-mobile", "phone"),
    ],
  },
  {
    key: "syrto",
    liveUrl: "https://app.syrto.ai/",
    categories: ["work"],
    logo: logo("Syrto"),
    colors: {
      primary: "#00acfc",
      background: ["#00acfc", "#1b4dd8", "#5ee0ff"],
    },
    stack: [],
    screens: [
      screen("Syrto", "market-comparison"),
      screen("Syrto", "company-search"),
      screen("Syrto", "knowledge"),
    ],
  },
  {
    key: "jellyfinSleepGuard",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/JellyfinSleepGuard",
    logo: logo("JellyfinSleepGuard", "logo.webp"),
    colors: {
      primary: "#7c6cff",
      background: ["#aa5cc3", "#00a4dc", "#7c6cff"],
    },
    stack: ["C#", ".NET 10", "TypeScript", "Jellyfin"],
    screens: [
      screen("JellyfinSleepGuard", "settings"),
      screen("JellyfinSleepGuard", "appearance"),
      screen("JellyfinSleepGuard", "overlay"),
    ],
  },
  {
    key: "widgets",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/Widgets",
    logo: logo("Widgets"),
    colors: {
      primary: "#b8ceb8",
      background: ["#b8ceb8", "#6d8f72", "#3e5a44"],
    },
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Jetpack Glance",
      "Hilt",
      "WorkManager",
      "Health Connect",
    ],
    screens: [
      screen("Widgets", "dashboard", "widget", 793),
      screen("Widgets", "calendar", "widget", 641),
      screen("Widgets", "weather", "widget", 320),
    ],
  },
  {
    key: "dailyLog",
    liveUrl: "https://demo.dailylog.pivi.dev/",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/DailyLog",
    logo: logo("DailyLog"),
    colors: {
      primary: "#8b7cf6",
      background: ["#6a5ae0", "#c7b2f9", "#8b7cf6"],
    },
    stack: ["Next.js", "React", "TypeScript", "SQLite", "Docker"],
    screens: [
      screen("DailyLog", "reports"),
      screen("DailyLog", "today"),
      screen("DailyLog", "calendar-mobile", "phone"),
    ],
  },
  {
    key: "quickSlate",
    liveUrl: "https://demo.quickslate.pivi.dev/",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/QuickSlate",
    logo: logo("QuickSlate"),
    colors: {
      primary: "#91c7b7",
      background: ["#91c7b7", "#367c6c", "#2c403a"],
    },
    stack: ["React", "TypeScript", "Vite", "Fastify", "PostgreSQL", "Docker"],
    screens: [
      screen("QuickSlate", "editor", "desktop", 1440),
      screen("QuickSlate", "list", "desktop", 1440),
      screen("QuickSlate", "editor-mobile", "phone", 390),
    ],
  },
  {
    key: "music",
    liveUrl: "https://music.pivi.dev/",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/Music",
    logo: logo("Music"),
    colors: {
      primary: "#a78bfa",
      background: ["#a78bfa", "#f472b6", "#22d3ee"],
    },
    stack: ["Vue 3", "Pinia", "TypeScript", "Tailwind CSS", "Vite"],
    screens: [
      screen("Music", "statistics"),
      screen("Music", "playlists"),
      screen("Music", "playlist-mobile", "phone"),
    ],
  },
  {
    key: "linktree",
    liveUrl: "https://linktree.pivi.dev/",
    categories: ["projects"],
    sourceUrl: "https://github.com/thisispivi/LinkTree",
    logo: logo("Linktree", "logo.webp"),
    colors: {
      primary: "#eb3678",
      background: ["#eb3678", "#fb773c", "#c7b2f9"],
    },
    stack: ["Vue 3", "TypeScript", "GSAP", "SCSS", "Vite"],
    screens: [
      screen("Linktree", "hero"),
      screen("Linktree", "projects"),
      screen("Linktree", "hero-mobile", "phone"),
    ],
  },
  {
    key: "resume",
    liveUrl: "https://resume.pivi.dev/",
    categories: ["projects", "aiGenerated"],
    sourceUrl: "https://github.com/thisispivi/Resume",
    logo: logo("Resume"),
    colors: {
      primary: "#2a9bb5",
      background: ["#2a9bb5", "#9fd3dc", "#0e6a7b"],
    },
    stack: ["React", "TypeScript", "Vite", "SCSS", "i18next"],
    screens: [
      screen("Resume", "design", "desktop", 1440),
      screen("Resume", "editor", "desktop", 1440),
      screen("Resume", "templates", "desktop", 1800),
    ],
  },
  {
    key: "tennisdle",
    liveUrl: "https://tennisdle.pivi.dev/",
    categories: ["projects", "deprecated"],
    sourceUrl: "https://github.com/thisispivi/Tennisdle",
    logo: logo("Tennisdle"),
    colors: {
      primary: "#e8d81a",
      background: ["#e8d81a", "#9acd32", "#3a7d44"],
    },
    stack: ["Vue 3", "TypeScript", "Vite", "SCSS", "Python"],
    screens: [
      screen("Tennisdle", "all-players"),
      screen("Tennisdle", "home"),
      screen("Tennisdle", "game"),
    ],
  },
  {
    key: "carsManager",
    liveUrl: "https://carsmanager.pivi.dev/",
    categories: ["projects", "aiGenerated", "deprecated"],
    sourceUrl: "https://github.com/thisispivi/CarsManager",
    logo: logo("CarsManager", "logo.webp"),
    colors: {
      primary: "#f85828",
      background: ["#f85828", "#ffb347", "#d7263d"],
    },
    stack: ["Flutter", "Dart", "Riverpod", "go_router"],
    screens: [
      screen("CarsManager", "expenses", "phone"),
      screen("CarsManager", "fuel", "phone"),
      screen("CarsManager", "garage", "phone"),
    ],
  },
];
