const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path) => base + "/" + path;

const eventYear = 2026;
const startDate = eventYear + "-12-07";
const endDate = (eventYear + 1) + "-01-15";

export const event = {
  title: "Winter of Code 9.0",
  year: eventYear,
  startDate,
  endDate,
};

const scheduleDate = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "long",
  day: "numeric",
  year: "numeric",
});
export const formatScheduleDate = (date) => scheduleDate.format(new Date(date));

export const tracks = [
  {
    slug: "infosec",
    name: "Infosec",
    image: "tracks-infosec.png",
    description: "Explore Linux isolation, network analysis, and encrypted file sharing.",
  },
  {
    slug: "web-development",
    name: "Web Development",
    image: "tracks-webd.png",
    description: "Build browser projects for studying, campus life, and local play.",
  },
  {
    slug: "app-development",
    name: "App Development",
    image: "tracks-ad.png",
    description: "Build mobile tools for ordering food, exchanging items, or studying.",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    image: "tracks-ml.png",
    description: "Implement and test a machine learning library from scratch.",
  },
  {
    slug: "ui-ux-design",
    name: "UI UX Design",
    image: "uiux.png",
    description: "Prototype a mobile app for learning, travel, volunteering, or shopping.",
  },
  {
    slug: "blockchain",
    name: "Blockchain",
    image: "tracks-blockchain.png",
    description: "Make shipments, donations, and other records easier to verify.",
  },
];

export const socials = {
  github: { name: "GitHub", href: "https://www.github.com/Cyber-Labs" },
  facebook: { name: "Facebook", href: "https://www.facebook.com/labscyber" },
  youtube: { name: "YouTube", href: "https://www.youtube.com/channel/UCFFQcQBj6A4Dkl_1fEdL5CA" },
  linkedin: { name: "LinkedIn", href: "https://www.linkedin.com/company/cyber-labs" },
  instagram: { name: "Instagram", href: "https://www.instagram.com/cyberlabs_iitism/" },
};
