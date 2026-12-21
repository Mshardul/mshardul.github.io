export type Education = {
  degree: string;
  institution: string;
  years: string;
  href?: string;
  /** Certifications sit on their own row on the home page. */
  certification?: boolean;
};

export const education: Education[] = [
  {
    degree: "Executive MBA",
    institution: "IIM Kashipur",
    years: "2025 – Present",
  },
  {
    degree: "M.Tech CSE",
    institution: "IIIT Bangalore",
    years: "2018 – 2020",
  },
  {
    degree: "B.Tech CSE",
    institution: "Graphic Era University",
    years: "2013 – 2017",
  },
  {
    degree: "Claude Certified Architect – Foundations",
    institution: "Anthropic",
    years: "Dec 2026",
    href: "https://www.credly.com/badges/db69ddac-824d-49fd-9d9c-411a1266d270/public_url",
    certification: true,
  },
  {
    degree: "Claude Certified Developer – Foundations",
    institution: "Anthropic",
    years: "Oct 2026",
    certification: true,
  },
];