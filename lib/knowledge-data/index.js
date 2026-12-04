import { psychologyTopics } from "./psychology";
import { economicsTopics } from "./economics";
import { historyTopics } from "./history";
import { geopoliticsTopics } from "./geopolitics";
import { politicsTopics } from "./politics";
import { englishTopics } from "./english";
import { scienceTopics } from "./science";
import { itTopics } from "./it";
import { earthScienceTopics } from "./earth-science";

export const KNOWLEDGE_CATEGORIES = [
  {
    slug: "psychology",
    title: "Psychology & Human Behaviour",
    subtitle: "How the mind works, why we bias, and what drives human decisions.",
    icon: "Brain",
    color: "purple",
    topics: psychologyTopics,
  },
  {
    slug: "economics",
    title: "Economics & Economic Systems",
    subtitle: "Incentives, markets, money, cycles, and how wealth is created.",
    icon: "TrendingUp",
    color: "emerald",
    topics: economicsTopics,
  },
  {
    slug: "history",
    title: "History & Civilizations",
    subtitle: "Empires, revolutions, and turning points that shaped our world.",
    icon: "Landmark",
    color: "amber",
    topics: historyTopics,
  },
  {
    slug: "geopolitics",
    title: "Geopolitics & International Relations",
    subtitle: "Geography, power shifts, chokepoints, diplomacy, and global order.",
    icon: "Globe",
    color: "blue",
    topics: geopoliticsTopics,
  },
  {
    slug: "politics",
    title: "Politics & Government",
    subtitle: "Institutions, constitutions, ideologies, and how power is checked.",
    icon: "Scale",
    color: "rose",
    topics: politicsTopics,
  },
  {
    slug: "english",
    title: "English Education",
    subtitle: "Linguistics, literature, pragmatics, and how language evolves.",
    icon: "BookOpen",
    color: "indigo",
    topics: englishTopics,
  },
  {
    slug: "science",
    title: "Science",
    subtitle: "From DNA and quantum mechanics to astrophysics and climate.",
    icon: "Atom",
    color: "cyan",
    topics: scienceTopics,
  },
  {
    slug: "it",
    title: "IT & Computer Science",
    subtitle: "Algorithms, AI, cybersecurity, cloud, and modern computing.",
    icon: "Cpu",
    color: "violet",
    topics: itTopics,
  },
  {
    slug: "earth-science",
    title: "Earth Science",
    subtitle: "Rocks, glaciers, oceans, atmosphere, and planetary geology.",
    icon: "Mountain",
    color: "teal",
    topics: earthScienceTopics,
  },
];

export function getCategoryBySlug(slug) {
  return KNOWLEDGE_CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getTotalTopicCount() {
  return KNOWLEDGE_CATEGORIES.reduce((sum, cat) => sum + cat.topics.length, 0);
}
