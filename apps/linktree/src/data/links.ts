import type { Component } from "vue";

import {
  GithubIcon,
  InstagramIcon,
  LinkedInIcon,
  ResumeIcon,
  XIcon,
  YoutubeIcon,
} from "@/assets";
import type { Locale } from "@/i18n";
import type en from "@/i18n/en.json";

export const repositoryUrl = "https://github.com/thisispivi/LinkTree";
export const email = "andreapiras2809@gmail.com";
export const avatarUrl =
  "https://pivi-travel-map.b-cdn.net/LinkTree/Images/Profile.png";

export interface SocialLink {
  key: Exclude<keyof typeof en.socials, "label">;
  icon: Component;
  url: string | ((locale: Locale) => string);
}

export const socialLinks: SocialLink[] = [
  {
    key: "resume",
    icon: ResumeIcon,
    url: (locale) =>
      `${repositoryUrl}/blob/main/resume/Andrea_Piras_Resume_${locale.slice(0, 2).toUpperCase()}.pdf`,
  },
  { key: "github", icon: GithubIcon, url: "https://github.com/thisispivi" },
  {
    key: "instagram",
    icon: InstagramIcon,
    url: "https://www.instagram.com/pi_waitforit_vi/",
  },
  {
    key: "linkedin",
    icon: LinkedInIcon,
    url: "https://www.linkedin.com/in/andrea-piras-pivi",
  },
  { key: "x", icon: XIcon, url: "https://x.com/ThisIsPivi" },
  {
    key: "youtube",
    icon: YoutubeIcon,
    url: "https://www.youtube.com/@andreapiras4885",
  },
];
