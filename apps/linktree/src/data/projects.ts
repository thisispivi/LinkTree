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

export interface Project {
  url: string;
  imageUrl: string;
  key: string;
  pillKeys: CategoryType[];
  githubUrl?: string;
}

export type Projects = Project[];

export const projects: Project[] = [
  {
    url: "https://map.pivi.dev/",
    imageUrl: "/projects/TravelMap.webp",
    key: "travelMap",
    pillKeys: [CategoryType.PROJECTS],
    githubUrl: "https://github.com/thisispivi/TravelMap",
  },
  {
    url: "https://thisispivi.github.io/BoardGamesTracker/",
    imageUrl: "/projects/BoardGamesTracker.webp",
    key: "boardGamesTracker",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://demo.boardgames.pivi.dev/",
  },
  {
    url: "https://app.syrto.ai/",
    imageUrl: "/projects/Syrto.webp",
    key: "syrto",
    pillKeys: [CategoryType.WORK],
  },
  {
    url: "https://carsmanager.pivi.dev/",
    imageUrl: "/projects/CarsManager.webp",
    key: "carsManager",
    pillKeys: [
      CategoryType.PROJECTS,
      CategoryType.AI_GENERATED,
      CategoryType.DEPRECATED,
    ],
    githubUrl: "https://github.com/thisispivi/CarsManager",
  },
  {
    url: "https://tennisdle.pivi.dev/",
    imageUrl: "/projects/Tennisdle.webp",
    key: "tennisdle",
    pillKeys: [CategoryType.PROJECTS, CategoryType.DEPRECATED],
    githubUrl: "https://github.com/thisispivi/Tennisdle",
  },
  {
    url: "https://resume.pivi.dev/",
    imageUrl: "/projects/Resume.webp",
    key: "resume",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/Resume",
  },
  {
    url: "https://github.com/thisispivi/JellyfinSleepGuard",
    imageUrl: "/projects/JellyfinSleepGuard.webp",
    key: "jellyfinSleepGuard",
    pillKeys: [CategoryType.PROJECTS, CategoryType.AI_GENERATED],
    githubUrl: "https://github.com/thisispivi/JellyfinSleepGuard",
  },
  {
    url: "https://linktree.pivi.dev/",
    imageUrl: "/projects/Linktree.webp",
    key: "linktree",
    pillKeys: [CategoryType.PROJECTS],
    githubUrl: "https://github.com/thisispivi/LinkTree",
  },
];
