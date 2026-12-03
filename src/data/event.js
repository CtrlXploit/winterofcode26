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
    description: "Cryptanalysis, steganography, malware analysis, and container internals.",
  },
  {
    slug: "web-development",
    name: "Web Development",
    image: "tracks-webd.png",
    description: "Campus discussion, inventory SaaS, hospital OPD, a DSA tracker, and a co-op firefighting game.",
  },
  {
    slug: "app-development",
    name: "App Development",
    image: "tracks-ad.png",
    description: "Android apps for home services, insurance, hostel repairs, and student budgets.",
  },
  {
    slug: "machine-learning",
    name: "Machine Learning",
    image: "tracks-ml.png",
    description: "Implement a machine learning library from scratch and compete on Kaggle.",
  },
  {
    slug: "ui-ux-design",
    name: "UI UX Design",
    image: "uiux.png",
    description: "Mobile app design for food delivery, shared expenses, student productivity, and event booking.",
  },
  {
    slug: "blockchain",
    name: "Blockchain",
    image: "tracks-blockchain.png",
    description: "Solidity contracts for relief drives, micro-lending, hotel bookings, and medicine supply chains.",
  },
];

export const socials = {
  github: { name: "GitHub", href: "https://www.github.com/Cyber-Labs" },
  facebook: { name: "Facebook", href: "https://www.facebook.com/labscyber" },
  youtube: { name: "YouTube", href: "https://www.youtube.com/channel/UCFFQcQBj6A4Dkl_1fEdL5CA" },
  linkedin: { name: "LinkedIn", href: "https://www.linkedin.com/company/cyber-labs" },
  instagram: { name: "Instagram", href: "https://www.instagram.com/cyberlabs_iitism/" },
};
