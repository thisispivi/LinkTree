export enum CategoryType {
  WORK = "work",
  PROJECTS = "projects",
  AI_GENERATED = "aiGenerated",
  DEPRECATED = "deprecated",
}

export const CategoryColor: Record<CategoryType, string> = {
  [CategoryType.WORK]: "#ee548c",
  [CategoryType.PROJECTS]: "#fc8b59",
  [CategoryType.AI_GENERATED]: "#4ade80",
  [CategoryType.DEPRECATED]: "#9ca3af",
};

type ScreenKind = "desktop" | "phone" | "widget";

interface Screen {
  src: string;
  kind: ScreenKind;
  width: number;
}

export interface Project {
  url: string;
  key: string;
  pillKeys: CategoryType[];
  githubUrl?: string;
  logo?: string;
  colors: {
    primary: string;
    background: string[];
  };
  stack: string[];
  screens: Screen[];
}

export type Projects = Project[];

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
    url: "https://map.pivi.dev/",
    key: "travelMap",
    pillKeys: [CategoryType.PROJECTS],
    githubUrl: "https://github.com/thisispivi/TravelMap",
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
    url: "https://demo.boardgames.pivi.dev/",
    key: "boardGamesTracker",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/BoardGamesTracker",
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
    url: "https://app.syrto.ai/",
    key: "syrto",
    pillKeys: [CategoryType.WORK],
    logo: logo("Syrto"),
    colors: {
      primary: "#3442ff",
      background: [],
    },
    stack: [],
    screens: [
      screen("Syrto", "market-comparison"),
      screen("Syrto", "company-search"),
      screen("Syrto", "knowledge"),
    ],
  },
  {
    url: "https://github.com/thisispivi/JellyfinSleepGuard",
    key: "jellyfinSleepGuard",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/JellyfinSleepGuard",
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
    url: "https://github.com/thisispivi/Widgets",
    key: "widgets",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/Widgets",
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
    url: "https://demo.dailylog.pivi.dev/",
    key: "dailyLog",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/DailyLog",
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
    url: "https://music.pivi.dev/",
    key: "music",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/Music",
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
    url: "https://linktree.pivi.dev/",
    key: "linktree",
    pillKeys: [CategoryType.PROJECTS],
    githubUrl: "https://github.com/thisispivi/LinkTree",
    logo: logo("Linktree"),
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
    url: "https://resume.pivi.dev/",
    key: "resume",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/Resume",
    logo: logo("Resume"),
    colors: {
      primary: "#2a9bb5",
      background: ["#2a9bb5", "#7fd1e0", "#0f4c5c"],
    },
    stack: ["React", "TypeScript", "Vite", "SCSS"],
    screens: [
      screen("Resume", "design"),
      screen("Resume", "editor"),
      screen("Resume", "export-mobile", "phone"),
    ],
  },
  {
    url: "https://tennisdle.pivi.dev/",
    key: "tennisdle",
    pillKeys: [CategoryType.PROJECTS, CategoryType.DEPRECATED],
    githubUrl: "https://github.com/thisispivi/Tennisdle",
    logo: logo("Tennisdle"),
    colors: {
      primary: "#e8d81a",
      background: ["#e8d81a", "#9acd32", "#3a7d44"],
    },
    stack: ["Vue", "TypeScript", "SCSS", "Python"],
    screens: [
      screen("Tennisdle", "all-players"),
      screen("Tennisdle", "home"),
      screen("Tennisdle", "game"),
    ],
  },
  {
    url: "https://carsmanager.pivi.dev/",
    key: "carsManager",
    pillKeys: [
      CategoryType.PROJECTS,
      CategoryType.AI_GENERATED,
      CategoryType.DEPRECATED,
    ],
    githubUrl: "https://github.com/thisispivi/CarsManager",
    logo: logo("CarsManager", "logo.webp"),
    colors: {
      primary: "#f85828",
      background: ["#f85828", "#ffb347", "#d7263d"],
    },
    stack: ["Flutter", "Dart", "Kotlin", "Swift"],
    screens: [
      screen("CarsManager", "expenses", "phone"),
      screen("CarsManager", "fuel", "phone"),
      screen("CarsManager", "garage", "phone"),
    ],
  },
];
