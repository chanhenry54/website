import type { ProjectEntry } from "./types";

// Listed in the order shown on /projects (most recent first).
export const projects: ProjectEntry[] = [
  {
    slug: "soundscape",
    title: "Soundscape",
    period: "2025",
    summary:
      "An app that uses real-world context and AI to generate music attuned to your surroundings, built by a team of five at Niantic Spatial's first company-wide hackathon.",
    highlights: [
      "Featured by Niantic Spatial in its hackathon recap.",
      "Designed and developed from the ground up.",
    ],
    tech: [],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Soundscape adds an auditory layer to places like theme parks, exhibits or an everyday walk outside by generating music that fits where you are. Possible uses range from tourism to entertainment to education.",
        ],
      },
    ],
  },
  {
    slug: "handoff",
    title: "Handoff",
    period: "Feb 2021",
    summary: "A collaborative low-code app builder, built by a team of four at HackSC 2021.",
    highlights: ["1st place in the HackSC 2021 \"Team\" vertical."],
    tech: ["JavaScript", "React", "Ant Design", "craft.js", "Sass", "Node.js"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Handoff is a low-code tool for building apps collaboratively, built by a team of four at HackSC 2021.",
        ],
      },
    ],
    links: [
      { label: "Source", href: "https://github.com/chanhenry54/handoff" },
      { label: "Devpost", href: "https://devpost.com/software/hi-u" },
    ],
  },
  {
    slug: "watchly",
    title: "Watchly",
    period: "Jan 2021 – Mar 2021",
    summary: "A social tracker for movies and TV shows, built by a team of three.",
    highlights: ["Designed and built for UCSD's Interaction Design course."],
    tech: ["JavaScript", "React", "Ant Design", "Sass", "Node.js", "Firebase"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Watchly is a social app for tracking the movies and TV shows you watch, built by a team of three for UCSD's Interaction Design course.",
        ],
      },
    ],
    links: [{ label: "Source", href: "https://github.com/chanhenry54/watchly" }],
  },
  {
    slug: "make-cents",
    title: "Make Cents",
    period: "Jun 2020",
    summary:
      "A round-up donation app supporting Black Lives Matter, built at Def Hacks 2020.",
    highlights: ["Won Script Foundation's Social Team of the Year."],
    tech: ["JavaScript", "React", "Ant Design", "Node.js", "Firebase"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Make Cents is a round-up donation app supporting Black Lives Matter, built at Def Hacks 2020.",
        ],
      },
    ],
    links: [
      { label: "Source", href: "https://github.com/chanhenry54/makecents" },
      { label: "Devpost", href: "https://devpost.com/software/makes-cents" },
    ],
  },
  {
    slug: "tag-it",
    title: "Tag.it",
    period: "Mar 2020 – Jun 2020",
    summary:
      "A Piazza-inspired Q&A forum built for UCSD's software engineering course, where I was the software development lead.",
    highlights: ["Software development lead for the team."],
    tech: ["JavaScript", "React", "React Bootstrap", "Node.js"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Tag.it is a class Q&A forum in the style of Piazza, built as the team project for UCSD's software engineering course.",
        ],
      },
    ],
    links: [{ label: "Source", href: "https://github.com/chanhenry54/tag.it" }],
  },
  {
    slug: "hechan-bot",
    title: "Hechan Bot",
    period: "Jul 2019",
    summary: "A Discord bot with commands for looking up League of Legends data.",
    highlights: ["Pulls game data from the Riot Games API and stores it in MongoDB."],
    tech: ["JavaScript", "Node.js", "Discord API", "Riot Games API", "MongoDB", "Heroku"],
    sections: [
      {
        heading: "Overview",
        paragraphs: [
          "Hechan Bot adds League of Legends commands to a Discord server, using the Riot Games API through the Kayn library and Mongoose for storage.",
        ],
      },
    ],
    links: [{ label: "Source", href: "https://github.com/chanhenry54/Hechan-Bot" }],
  },
  {
    slug: "bobabit",
    title: "Bobabit",
    period: "Oct 2018",
    summary: "An arcade game about catching milk tea toppings, built at SD Hacks 2018.",
    highlights: ["Team project built in Python with Pygame."],
    tech: ["Python", "Pygame", "Heroku"],
    sections: [
      {
        heading: "Overview",
        paragraphs: ["Bobabit is an arcade game where you catch milk tea toppings, built at SD Hacks 2018."],
      },
    ],
    links: [{ label: "Source", href: "https://github.com/chanhenry54/Bobabit" }],
  },
];

export function getProject(slug: string): ProjectEntry | undefined {
  return projects.find((entry) => entry.slug === slug);
}
