/**
 * Single source of truth for the site's content — the equivalent of
 * `_config.yml` + `_data/` in a Jekyll academic theme.
 *
 * Edit this file to update the bio, news, publications and links.
 * Publications are listed on /publications; those with `selected: true` also show on the home page.
 */

export interface LinkItem {
  label: string;
  href: string;
}

export interface NewsItem {
  /** Date the news was posted, e.g. "Oct 7, 2026". */
  date: string;
  /** Wrap words in **double asterisks** to show them in bold. */
  text: string;
  link?: LinkItem;
}

export interface Publication {
  title: string;
  /** Author names in order. Entries matching `profile.name` are highlighted. */
  authors: string[];
  /** Full venue name, e.g. "Conference on Robot Learning". Omit if there is none. */
  venue?: string;
  /** Where the venue took place, e.g. "Munich, Germany". */
  location?: string;
  /** Short venue badge, e.g. "CoRL". */
  abbr?: string;
  year: number;
  /** Show on the home page under "Selected publications". */
  selected?: boolean;
  /** e.g. [{ label: "PDF", href: "..." }, { label: "Code", href: "..." }] */
  links?: LinkItem[];
}

export interface ResearchInterest {
  title: string;
  description: string;
}

export const profile = {
  name: "Bimal Thapa Magar",
  firstName: "Bimal",
  lastName: "Thapa Magar",
  role: "Incoming PhD Student",
  lab: {
    name: "SEAL Lab",
    // The lab name is linked to this URL wherever it appears on the site.
    url: "https://liangkai.org/lab/",
  },
  university: {
    name: "Texas Tech University",
    shortName: "TTU",
    url: "https://www.ttu.edu",
  },
  photo: "/images/prof_pic.jpg",
  email: "bimalmagar873@gmail.com",
  github: "https://github.com/bimalmagar10",
  linkedin: "https://www.linkedin.com/in/bimal-thapa-magar-6582b0256",
  // Paste your Google Scholar profile URL here; the link stays hidden while this is empty.
  googleScholar: "https://scholar.google.com/citations?user=nl4awHUAAAAJ&hl=en",
  // Optional — drop a PDF in /public (e.g. "/cv.pdf") to show a CV link.
  cv: "",
  siteUrl: "https://bimalthapamagar.com.np",
  // Used for search engines and link previews.
  tagline:
    "Incoming PhD student at Texas Tech University working on safe, efficient and real-time autonomous systems.",
};

export const researchInterests: ResearchInterest[] = [
  {
    title: "Efficient inference for large models",
    description:
      "Making LLMs and vision-language-action (VLA) models cheaper to run in latency, memory and energy.",
  },
  {
    title: "Real-time autonomous systems",
    description:
      "Meeting the hard timing budgets of robots and other systems that have to perceive, decide and act in the loop.",
  },
  {
    title: "Resource-constrained deployment",
    description:
      "Getting capable models off the datacenter and onto the hardware that autonomous systems actually carry.",
  },
];

/** Newest first. */
export const news: NewsItem[] = [
  {
    date: "Nov 1, 2026",
    text: "Our paper “When Delay Meets Drift” was accepted at the **CoRL 2026** Workshop on the Science of Physical AI Safety (SPAIS) in Austin, Texas, USA.",
    link: { label: "[paper]", href: "https://arxiv.org/abs/2611.02101" },
  },
  {
    date: "Oct 7, 2026",
    text: "Incoming PhD student at Texas Tech University in the SEAL Lab, starting **Spring 2027**.",
  },
  {
    date: "Oct 5, 2026",
    text: "Our paper “DuoMamba” was accepted at **ACCV 2026** in Osaka, Japan.",
    link: {
      label: "[paper]",
      href: "https://openaccess.thecvf.com/content/ACCV2026/papers/Kim_DuoMamba_A_Vision_Backbone_with_Duo_Scan_and_Resolution-Aware_Mixer_ACCV_2026_paper.pdf",
    },
  },
];

/** Work under submission or not yet published; listed first on /publications. */
export const preprints: Publication[] = [
  {
    title: "RT-Glance: Context-Aware Adaptive Reasoning for Driving VLAs",
    authors: [
      "Bimal Thapa Magar",
      "Dawei Chen",
      "Yingcong Li",
      "Qingzhao Zhang",
      "Liangkai Liu",
    ],
    venue: "Under submission",
    abbr: "Preprint",
    year: 2026,
  },
  {
    title: "Revisiting AI Variations in Autonomous Driving",
    authors: ["Liangkai Liu", "Bimal Thapa Magar", "Beibei Ren"],
    venue: "Under submission",
    abbr: "Preprint",
    year: 2026,
  },
  {
    title:
      "A Context Plane for Drone Fleets: Adapting Cooperative Perception at Runtime",
    authors: ["Liangkai Liu", "Bimal Thapa Magar"],
    venue: "Under submission",
    abbr: "Preprint",
    year: 2026,
  },
];

export const publications: Publication[] = [
  {
    title:
      "When Delay Meets Drift: Physical Safety of Robot Foundation Models Is a Cross-Layer Problem",
    authors: ["Liangkai Liu", "Bimal Thapa Magar"],
    venue: "CoRL Workshop on the Science of Physical AI Safety (SPAIS)",
    location: "Austin, Texas, USA",
    abbr: "CoRL WS",
    year: 2026,
    selected: true,
    links: [
      {
        label: "OpenReview",
        href: "https://openreview.net/forum?id=zxFKVsaObj",
      },
      { label: "arXiv", href: "https://arxiv.org/abs/2611.02101" },
      { label: "PDF", href: "https://arxiv.org/pdf/2611.02101" },
    ],
  },
  {
    title:
      "DuoMamba: A Vision Backbone with Duo Scan and Resolution-Aware Mixer Scheduling",
    authors: [
      "Gwangsoo Kim",
      "Seungkyu Oh",
      "Dohhoon Kim",
      "Nirmal Adhikari",
      "Bimal Thapa Magar",
      "Suan Lee",
      "Wookey Lee",
    ],
    venue: "Asian Conference on Computer Vision (ACCV)",
    location: "Osaka, Japan",
    abbr: "ACCV",
    year: 2026,
    selected: true,
    links: [
      {
        label: "PDF",
        href: "https://openaccess.thecvf.com/content/ACCV2026/papers/Kim_DuoMamba_A_Vision_Backbone_with_Duo_Scan_and_Resolution-Aware_Mixer_ACCV_2026_paper.pdf",
      },
      { label: "Code", href: "https://github.com/kksoo1769/DuoMamba" },
    ],
  },
  {
    // Add the university as `location` (e.g. "University name, City, Country").
    title:
      "Statistical Analysis of Outlier Patterns in Low-bit Quantization Strategies in Large Language Models",
    authors: ["Bimal Thapa Magar"],
    venue: "Master's thesis",
    abbr: "Thesis",
    year: 2026,
    selected: true,
  },
];

export const navLinks: LinkItem[] = [
  { label: "about", href: "/" },
  { label: "publications", href: "/publications" },
  { label: "blog", href: "/blogs" },
];
