import type { Link } from "./types";

export const site = {
  name: "Henry Chan",
  intro:
    "Software engineer at Niantic Spatial, building the Scaniverse product. Previously at MongoDB. Avid musician.",
  /** Shown in the footer. */
  links: [
    { label: "GitHub", href: "https://github.com/chanhenry54" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/henry-c/" },
    { label: "Email", href: "mailto:chanhenry54@gmail.com" },
  ] satisfies Link[],
};
