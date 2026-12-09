export type ProjectId = "apparel" | "maklaw" | "forma";

export interface ProjectScene {
  label: string;
  desc: string;
}

export interface Project {
  tag: string;
  title: string;
  tagline: string;
  image: string;
  portrait?: boolean;
  scenes: ProjectScene[];
  problem: string;
  solution: string;
  live: string | null;
}

export const projects: Record<ProjectId, Project> = {
  apparel: {
    tag: "Client · Unreleased",
    title: "European Luxury Apparel",
    tagline: "Bringing European luxury to India.",
    image: "/assets/work-apparel.jpg",
    portrait: true,
    scenes: [
      { label: "Hero", desc: "Timeless beauty, elegance." },
      { label: "Weekly selection", desc: "The collection, curated." },
      { label: "Product detail", desc: "Craft and price, side by side." },
    ],
    problem:
      "Bring a luxury European brand into India at a ₹25K–₹35K price point — a hard sell in a market where fast fashion is booming, valued near $10 billion and surging 30–40% a year.",
    solution:
      "The site had to shout luxury without ever saying the word: European standards of quality and testing, and designs that read a clear cut above fast fashion. The build was delivered; it didn't go live due to stock issues on the client's side. (Brand name and logo redacted.)",
    live: null,
  },
  maklaw: {
    tag: "Live Site",
    title: "MAKLAW.IN",
    tagline: "Building trust in legal practice.",
    image: "/assets/work-maklaw.png",
    scenes: [
      { label: "Before", desc: "The original site." },
      { label: "After", desc: "The persona-aware home." },
      { label: "After", desc: "Modern Heritage — the About story." },
    ],
    problem:
      "Give the site a modern facelift while working inside the ethics of legal practice, where firms can't advertise themselves anywhere in or outside the site. So the site had to stay generic for every visitor — the same story for everyone.",
    solution:
      "No targeted ads, no flowery gimmicks. We built 'paths' for a person on a mission and kept them in an echo chamber — a startup founder only ever sees content built around startups: blogs, forms, case studies, advice. That's how the bounce rate dropped. The site is live and results are being monitored.",
    live: "https://maklaw.in",
  },
  forma: {
    tag: "Personal · The Concept",
    title: "FORMA",
    tagline: "A premium object-and-interior store, imagined.",
    image: "/assets/work-forma.jpg",
    scenes: [
      { label: "Storefront", desc: "The quiet entrance." },
      { label: "Catalogue", desc: "Objects in context." },
      { label: "Detail", desc: "Material honesty." },
    ],
    problem:
      "A self-directed study: how do you make a digital store feel like walking into a calm, expensive room — where restraint is the loudest thing in it?",
    solution:
      "Every screen earns its silence. Typography carries the brand, imagery breathes, and the interface gets out of the way so the objects can speak. A concept piece on how confidence reads on screen.",
    live: null,
  },
};

export const tocItems = [
  { id: "premise", num: "01", label: "Premise" },
  { id: "credentials", num: "02", label: "Credentials" },
  { id: "manifesto", num: "03", label: "Manifesto" },
  { id: "method", num: "04", label: "Method" },
  { id: "work", num: "05", label: "Work" },
  { id: "ai", num: "06", label: "AI" },
  { id: "about", num: "07", label: "About" },
  { id: "contact", num: "08", label: "Contact" },
] as const;
