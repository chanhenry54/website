import type { WorkEntry } from "./types";

// Listed in the order shown on /work (most recent first).
// One entry per company; each role there gets its own section on the detail page.
export const work: WorkEntry[] = [
  {
    slug: "niantic",
    company: "Niantic Spatial (formerly Niantic)",
    role: "Software Engineer",
    period: "Oct 2024 – Present",
    location: "San Francisco Bay Area",
    summary:
      "Software engineer on Product Foundations at Niantic Spatial, building the flagship Scaniverse product. I joined Niantic's AR Mapping team before Niantic Spatial spun out from Niantic in May 2025.",
    highlights: [
      "Shipped 0-to-1 core functionality and user flows for Scaniverse, generating signups from 1000+ enterprise customers and powering 300+ customer demos.",
      "Launched the company's first Stripe-integrated subscription system, including billing, credit allocation and entitlement management, generating $4K MRR.",
      "Engineered a Three.js rendering system that turns user scans into interactive 3D meshes and Gaussian splats.",
      "Improved loading times by 50% on a legacy mapping web tool used to debug 10M+ mapping scans.",
    ],
    tech: ["TypeScript", "JavaScript", "React", "Three.js", "SQL", "Stripe"],
    sections: [
      {
        heading: "Product Foundations · May 2025 – Present",
        paragraphs: [
          "Shipped 0-to-1 core functionality and user flows for the company's flagship Scaniverse product, generating signups from 1000+ enterprise customers and powering 300+ customer demos.",
          "Partnered closely with product, marketing and design teams to launch the company's first Stripe-integrated subscription system, including billing, credit allocation and entitlement management, generating $4K MRR.",
          "Engineered a Three.js rendering system that transformed hundreds of user scan assets into interactive 3D meshes and Gaussian splats for large-scale scene visualization.",
          "Drove project scoping, sprint planning and release execution for 3 major milestone releases while mentoring 4 junior engineers.",
        ],
      },
      {
        heading: "AR Mapping · Oct 2024 – May 2025",
        paragraphs: [
          "Owned and revitalized a legacy mapping web tool, working with multiple operations teams to support enterprise use cases, while improving loading times by 50% and enhancing debugging features for 10M+ mapping scans.",
          "Developed in-house geolocation logic for map client interfaces, reducing reliance on costly third-party integrations by 5%.",
          "Revamped critical geospatial browser user flows, increasing conversion rate by 5% and streamlining QA testing by 10%.",
          "Mentored a software engineering apprentice through the delivery of multiple production client tool features, providing guidance on software design, review, testing and engineering best practices.",
        ],
      },
    ],
  },
  {
    slug: "mongodb",
    company: "MongoDB",
    role: "Software Engineer Intern → Software Engineer",
    period: "Jun 2021 – Oct 2024",
    location: "San Francisco Bay Area / Remote",
    summary:
      "Software engineer on Atlas Online Archiving, after a summer internship on the Data Platforms team.",
    highlights: [
      "Led the initiative to support Atlas Online Archives as a queryable data source in federated database instances for 500+ customers.",
      "Built Azure storage support for Online Archives for hundreds of customers.",
      "Reduced SLA resolution times by 20% by adding alert coverage and standardizing incident runbooks.",
    ],
    tech: ["Java", "Go", "TypeScript", "JavaScript", "React", "MongoDB", "Google Pub/Sub"],
    sections: [
      {
        heading: "Software Engineer, Atlas Online Archiving · Aug 2022 – Oct 2024 · San Francisco Bay Area",
        paragraphs: [
          "Launched optional expiration configuration for datasets created by data lake pipelines, automating deletion of thousands of old datasets.",
          "Led the initiative to support Atlas Online Archives as a queryable data source in federated database instances for 500+ customers.",
          "Built Azure storage support for Online Archives, increasing cloud storage accessibility and flexibility for hundreds of customers.",
          "Enhanced observability by adding alert coverage and standardizing incident runbooks, reducing SLA resolution times by 20%.",
          "Helped onboard new engineers and interns to the team's codebase and system architecture.",
        ],
      },
      {
        heading: "Software Engineer Intern, Data Platforms · Jun 2021 – Aug 2021 · Remote",
        paragraphs: [
          "Built a hub for hundreds of development notifications from data pipelines, making it easier for data analysts to self-serve.",
          "Integrated the microservice architecture with Google Pub/Sub to improve system scalability and modularity.",
          "Designed a modular front-end interface that lets users customize their subscriptions to 100+ event notifications.",
        ],
      },
    ],
  },
  {
    slug: "sdsc",
    company: "San Diego Supercomputer Center",
    role: "Software Engineer Intern → Software Engineer Lead",
    period: "Oct 2019 – Dec 2020",
    summary:
      "Built internal tools and customer-facing sites for Research Data Services, first as an intern and then leading a team of interns.",
    highlights: [
      "Managed a team of 8 interns building new workflows for a cloud project management tool, improving productivity by 30%.",
      "Created the official GO FAIR US website.",
    ],
    tech: ["Python", "JavaScript", "Angular", "PHP", "MySQL"],
    sections: [
      {
        heading: "Software Engineer Lead, Research Data Services · Sep 2020 – Dec 2020",
        paragraphs: [
          "Managed a team of 8 interns to build new workflows for a cloud project management tool, improving productivity by 30%.",
          "Deployed new scripts to export financial SQL data on 100+ customers to internal management applications.",
        ],
      },
      {
        heading: "Software Engineer Intern, Research Data Services · Oct 2019 – Jun 2020",
        paragraphs: [
          "Redesigned the price estimator tool interface to give customers clearer cost breakdowns for 20+ data services.",
          "Overhauled workflow management tools with a new database system to increase task accountability and communication.",
          "Created the GO FAIR US official website to support the organization's needs and publicize its partnership with the center.",
        ],
      },
    ],
  },
  {
    slug: "servicenow",
    company: "ServiceNow",
    role: "Software Engineer Intern",
    period: "Jun 2020 – Sep 2020",
    summary: "Software engineering intern on the IT Service Management team.",
    highlights: [
      "Implemented Outlook calendar integration for IT appointment scheduling using Microsoft Azure spoke connections.",
      "Competed in two company hackathons: a finalist in the first and first place in the second.",
    ],
    tech: ["JavaScript", "React", "Angular", "Microsoft Azure"],
    sections: [
      {
        heading: "IT Service Management · Jun 2020 – Sep 2020",
        paragraphs: [
          "Implemented Outlook calendar integration for IT appointment scheduling using Microsoft Azure spoke connections.",
          "Designed a new scripting interface for the ServiceNow platform to improve operational visibility and customer accessibility.",
          "Developed UI components for an ML-based occupancy app that tracks 1000+ employees entering and exiting in real time.",
        ],
      },
    ],
  },
];

export function getWork(slug: string): WorkEntry | undefined {
  return work.find((entry) => entry.slug === slug);
}
