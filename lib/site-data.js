import { BookOpen, Smartphone } from "lucide-react";

export const personalInfo = {
  name: "Amit Kumar",
  title: "React Native Developer building production mobile apps used by 240K+ users.",
  subtitle:
    "I design and ship production mobile applications across Android, iOS, and Web, with a focus on React Native, Firebase, and pragmatic AI integrations.",
  about:
    "I enjoy building products that people actually use. From independently growing Android apps to hundreds of thousands of users to shipping production React Native apps at Destya Studio, my focus has always been creating software that feels fast, reliable, and enjoyable.",
  location: "New Delhi, India",
  email: "amit@coderespite.in",
  github: "https://github.com/amit265",
  linkedin: "https://www.linkedin.com/in/amit265/",
  resumeUrl: "/assets/Amit-Kumar-React-Native-Developer.pdf",
};

export const metrics = [
  { label: "Production Apps", value: "5+" },
  { label: "Active Users", value: "240K+" },
  { label: "Analytics Events", value: "54M+" },
  { label: "Apps Published", value: "10+" },
];

export const experience = [
  {
    company: "Destya Studio",
    role: "Lead React Native Developer",
    period: "2024 - Present",
    description:
      "Leading mobile architecture and release engineering across client and internal products using Expo, React Native, and Firebase.",
    achievements: [
      "Shipped 5+ production apps across iOS, Android, and Web using Expo, TypeScript, and React Native New Architecture",
      "Maintained 99.5%+ crash-free session rates monitored via Sentry and Firebase Crashlytics",
      "Built real-time shared partner experiences using Firebase Firestore real-time listeners and TanStack React Query",
      "Automated CI/CD pipelines with Expo EAS, GitHub Actions, and custom Google Play Developer API promotion scripts",
      "Engineered core infrastructure: Push notifications (FCM), App Links (Universal Deep Linking), and AdMob layouts",
    ],
    logo: "https://destyastudio.com/favicon.ico",
    location: "Remote",
    url: "https://destyastudio.com",
    tags: ["React Native", "Expo", "Firebase", "TypeScript", "CI/CD", "Jest"],
  },
  {
    company: "Career Sabbatical (BPSC)",
    role: "Civil Services Aspirant & Self-Directed Engineering",
    period: "2022 - 2024",
    description:
      "Pursued Bihar Public Service Commission examinations while conducting targeted upskilling in modern TypeScript and React Native ecosystems.",
    achievements: [
      "Qualified for the BPSC Mains examination in 3 consecutive attempts, demonstrating long-term focus and analytical discipline",
      "Completed comprehensive deep-dives into modern mobile architectures, state machines, and cross-platform app ecosystems",
    ],
    logo: <BookOpen className="w-6 h-6 text-accent" />,
    location: "India",
    tags: ["Analytical Rigor", "Discipline", "Continuous Learning"],
  },
  {
    company: "Independent Android Developer (Almanac Explorer)",
    role: "Android Engineer",
    period: "2018 - 2021",
    description:
      "Designed, developed, and monetized 5 native Android applications on the Google Play Store.",
    achievements: [
      "Built, published, and monetized 5 native Android apps in Java and XML, scaling portfolio to 240,000+ organic users and 54M+ tracked engagement events",
      "Maintained 4.5+ star average ratings across 145K+ organic installs through memory leak profiling and lean APK optimization",
      "Ran data-driven monetization with Google AdMob and Firebase Remote Config, testing ad frequency to maximize 30-day retention",
    ],
    logo: <Smartphone className="w-6 h-6 text-accent" />,
    location: "India",
    tags: ["Android SDK", "Java", "Firebase", "Google Play Console"],
  },
];

export const projects = [
  {
    slug: "spin-the-wheel",
    title: "Spinny: Random Picker Wheel",
    description:
      "Decision-making utility app featuring custom vector wheel rendering in react-native-svg, tactile exponential deceleration physics, and synchronized audio/haptic feedback.",
    impact:
      "Shipped on Apple App Store and Google Play with multi-language localization supporting 7 languages (EN, ES, DE, FR, PT, HI, ID).",
    techStack: "React Native, Expo, react-native-svg, Audio/Haptics, Hermes",
    type: "Utility & Decision Maker",
    platform: "Android / iOS / Web",
    url: "",
    live: "https://play.google.com/store/apps/details?id=com.mindcraftlearning.spinthewheel",
    appStore: "https://apps.apple.com/us/app/spinny-random-picker-wheel/id6760378786",
    quickView: "https://spin-the-wheel-eight.vercel.app/",
    graphicImage: "https://destyastudio.com/apps/spin-the-wheel/icon.png",
    featured: true,
    hasCaseStudy: false,
    screenshots: ["https://destyastudio.com/apps/spin-the-wheel/screenshots/screenshot_1.png"],
    seoKeywords: ["Spinny Random Picker Wheel", "React Native decision utility app", "react-native-svg wheel"],
  },
  {
    slug: "question-games",
    title: "AI Icebreaker: Question Games",
    description:
      "Conversational card game featuring curated category decks, partner Couple Mode with live reactions, and dynamic AI follow-up questions.",
    impact:
      "Powered by Groq Cloud API (Llama 3.1) and Firebase Firestore real-time listeners; optimized with Shopify FlashList and Sentry monitoring.",
    techStack: "React Native, Firestore, Groq (Llama 3.1), FlashList, Expo",
    type: "Social & Lifestyle",
    platform: "Android / iOS",
    url: "",
    live: "https://play.google.com/store/apps/details?id=com.mindcraftlearning.questiongames",
    appStore: "https://apps.apple.com/us/app/ai-icebreaker-question-games/id6759521053",
    quickView: "https://question-games-omega.vercel.app/",
    graphicImage: "https://destyastudio.com/apps/question-games/icon.png",
    featured: true,
    hasCaseStudy: false,
    screenshots: [
      "https://destyastudio.com/apps/question-games/screenshots/screenshot_1.png"
    ],
    seoKeywords: [
      "AI Icebreaker Question Games",
      "React Native Groq LLM app",
      "Firestore real-time mobile app",
    ],
  },
  {
    slug: "trivia-quest-ai",
    title: "Trivia Quest: AI Quiz Generator",
    description:
      "AI trivia app generating on-demand quizzes across 9 diverse categories with private-by-default local profile storage and global leaderboards.",
    impact:
      "Directly integrated with Google Generative AI (Gemini SDK) for on-the-fly quiz generation with responsive Lottie animations and offline progress tracking.",
    techStack: "React Native, Google Gemini SDK, Lottie, Firebase, Expo",
    type: "Education & Trivia",
    platform: "Android / iOS",
    url: "",
    live: "https://play.google.com/store/apps/details?id=com.coderespite.triviaquestai",
    appStore: "https://apps.apple.com/us/app/trivia-quest-ai-brain-quiz/id6760843431",
    quickView: "https://trivia-quest-ai.vercel.app/",
    graphicImage: "https://destyastudio.com/apps/trivia-quest-ai/icon.png",
    featured: true,
    hasCaseStudy: false,
    screenshots: ["https://destyastudio.com/apps/trivia-quest-ai/screenshots/screenshot_1.png"],
    seoKeywords: [
      "Trivia Quest AI",
      "Google Gemini React Native quiz",
      "AI mobile app developer",
    ],
  },
];

export const caseStudies = {
  "spin-the-wheel": {
    title: "Spin the Wheel : Pick for me",
    subtitle: "A highly customizable and smooth decision-making utility app",
    problem:
      "Most decision-making wheel apps on the market suffer from janky webview-based physics, intrusive full-screen ads on every interaction, and rigid slice configurations. Users wanted a tactile, responsive tool with instant customization for board games, meal choices, and classroom activities.",
    role: [
      "Lead React Native developer",
      "Designed the physics-based spinning animation system",
      "Built custom category management and sound haptic feedback",
    ],
    architecture: [
      "React Native + Expo for rapid cross-platform deployment",
      "Reanimated 3 for 60fps UI-thread decay and momentum animations",
      "AsyncStorage for local persistence of custom wheel configurations",
    ],
    challenges: [
      {
        title: "Animation Performance",
        detail:
          "Running high-frequency rotation calculations over the React Native JS bridge caused frame drops on mid-range Android devices. Offloaded the rotation matrix and decelerating decay physics directly to the UI thread using Reanimated worklets, locking animation at 60fps.",
      },
      {
        title: "State Management",
        detail:
          "Users frequently edited slices, colors, and weights dynamically. Decoupled volatile wheel rendering state from persistent user configurations, ensuring seamless edits without re-rendering the entire canvas.",
      },
    ],
    outcome: [
      "Shipped to iOS and Android",
      "Maintains a high rating for utility, tactile haptic response, and ease of use",
    ],
    techStack: "React Native, Expo, Reanimated, AsyncStorage",
    live: "https://destyastudio.com/products/spin-the-wheel",
    graphicImage: "https://destyastudio.com/apps/spin-the-wheel/icon.png",
    screenshots: ["https://destyastudio.com/apps/spin-the-wheel/screenshots/screenshot_1.png"],
  },
  "trivia-quest-ai": {
    title: "Trivia Quest AI: Fun Quiz Game",
    subtitle: "Automating infinite quiz content generation using Large Language Models",
    problem:
      "Traditional trivia apps rely on static, hardcoded databases that users quickly exhaust, leading to high churn. Building a sustainable content pipeline manually is slow and costly. We needed infinite, high-variety quiz categories dynamically generated on demand.",
    role: [
      "Lead Developer",
      "Integrated Groq and Gemini APIs for sub-second dynamic question generation",
      "Built the gameplay loop, scoring state machine, and fallback mechanisms",
    ],
    architecture: [
      "React Native + Expo for frontend mobile interface",
      "Firebase for user authentication, streak tracking, and high scores",
      "Serverless orchestration for secure LLM API token management and prompt validation",
    ],
    challenges: [
      {
        title: "LLM Consistency",
        detail:
          "Raw LLM completions frequently hallucinated invalid JSON or missed keys under heavy load. Enforced strict JSON schema mode, few-shot prompt guards, and an automated client-side sanitizer with regex fallbacks to guarantee zero runtime parse crashes.",
      },
      {
        title: "Latency",
        detail:
          "Waiting 3–5 seconds between questions disrupted gameplay rhythm. Implemented a proactive background pre-fetching queue that streams and validates the next question set while the player answers the current prompt.",
      },
    ],
    outcome: [
      "Shipped successfully with infinite replayability across hundreds of topics",
      "Eliminated manual question curation overhead while keeping round load times under 200ms",
    ],
    techStack: "React Native, Firebase, Expo, Groq/Gemini LLM APIs",
    live: "https://destyastudio.com/products/trivia-quest-ai",
    graphicImage: "https://destyastudio.com/apps/trivia-quest-ai/icon.png",
    screenshots: ["https://destyastudio.com/apps/trivia-quest-ai/screenshots/screenshot_1.png"],
  },
  "question-games": {
    title: "Question Games",
    subtitle: "Building real-time multiplayer sessions with Firebase and AI follow-ups",
    problem:
      "Social games often feel static: fixed question lists, no shared session state, and awkward pauses when a group runs out of prompts. The product needed to feel alive in group settings - couples, parties, and family nights - without requiring accounts or heavy setup.",
    role: [
      "Lead React Native developer at Destya Studio",
      "Owned architecture for session sync, game modes, and offline-friendly UX",
      "Integrated AI follow-up generation for dynamic conversation flow",
    ],
    architecture: [
      "React Native + Expo for cross-platform delivery with a shared UI layer",
      "Redux for predictable game-mode state and session transitions",
      "Firebase Realtime Database for low-latency shared session state across devices",
      "AsyncStorage for offline caching of curated prompts and recently played content",
      "Firebase Crashlytics for production stability monitoring",
    ],
    firebaseDetails: [
      "Session documents keyed by room codes so groups can join without sign-up",
      "Realtime listeners keep prompt state, turn order, and mode changes synchronized",
      "Optimistic UI updates with rollback when sync conflicts occur on slow networks",
    ],
    challenges: [
      {
        title: "Latency vs. consistency",
        detail:
          "Party games need instant feedback. We prioritized perceived responsiveness with optimistic updates while Firebase listeners reconciled authoritative state.",
      },
      {
        title: "Offline-first prompts",
        detail:
          "Road trips and patchy connectivity required cached prompt packs so gameplay could continue without a live connection after initial load.",
      },
      {
        title: "Mode complexity",
        detail:
          "Truth or Dare, Would You Rather, and deep-talk categories each needed different state shapes without bloating the navigation tree.",
      },
    ],
    outcome: [
      "Shipped to Google Play as AI Icebreaker: Question Games with multiple game modes",
      "Supports specialized categories for couples, parties, family nights, and creators",
      "Demonstrates production Firebase Realtime Database patterns for shared mobile sessions",
    ],
    techStack: "React Native, Firebase Realtime Database, Redux, Expo, AsyncStorage, Crashlytics",
    live: "https://play.google.com/store/apps/details?id=com.mindcraftlearning.questiongames",
    graphicImage: "https://destyastudio.com/apps/question-games/icon.png",
    screenshots: [
      "https://destyastudio.com/apps/question-games/screenshots/screenshot_1.png"
    ],
  },
};

export const skills = [
  {
    name: "React Native",
    context: "Leading mobile development at Destya Studio using Expo, React Native New Architecture, vector graphics, and offline-first storage.",
  },
  {
    name: "Firebase",
    context: "Extensive production experience using Firestore real-time listeners, Crashlytics, FCM, and tracking 54M+ events in Analytics.",
  },
  {
    name: "TypeScript",
    context: "Default language for all recent projects, enforcing strict typing across data layers and API contracts.",
  },
  {
    name: "AI & LLMs",
    context: "Integrated Groq (Llama 3.1) and Google Gemini SDKs for dynamic in-app content generation and smart follow-ups.",
  },
  {
    name: "Next.js",
    context: "Building fast, SEO-optimized web platforms (like this portfolio) using App Router, React Server Components, and Tailwind CSS.",
  },
  {
    name: "State & Caching",
    context: "Managing asynchronous server-state caching, optimistic UI updates, and offline persistence via TanStack React Query.",
  },
  {
    name: "Testing & CI/CD",
    context: "Configuring unit testing with Jest and automated deployment pipelines via Expo EAS and GitHub Actions.",
  },
  {
    name: "Analytics & Growth",
    context: "Grew independent apps to 240K+ users through App Store Optimization, Firebase A/B testing, and AdMob integration.",
  },
];

export const certifications = [
  {
    title: "Namaste React",
    org: "Akshay Saini",
    cert_link: "https://coderespite.in/image/react.jpg",
  },
  {
    title: "Responsive Web Design",
    org: "freeCodeCamp",
    cert_link:
      "https://www.freecodecamp.org/certification/amit265/responsive-web-design",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    org: "freeCodeCamp",
    cert_link:
      "https://www.freecodecamp.org/certification/amit265/javascript-algorithms-and-data-structures-v8",
  },
];

export const education = [
  {
    degree: "B.Tech, Computer Science",
    school: "Aryabhatta Knowledge University, Patna",
    meta: "2014 - 2018 • CGPA: 8.21",
  },
];

export const aboutContent = {
  title: "About Amit Kumar",
  intro:
    "I'm a React Native product engineer who cares about shipping consumer apps that people actually use - not just demos.",
  paragraphs: [
    "My recent work at Destya Studio focuses on cross-platform mobile products with Firebase-backed real-time features, custom animations, and AI integrations. I enjoy owning the full loop from architecture to Play Store launch.",
    "Before returning full-time to software, I spent two years preparing for the Bihar Public Service Commission and qualified for the mains exam three times. That period built discipline and long-range consistency that shows up in how I debug, iterate, and ship.",
    "Earlier, as an independent Android developer, I grew consumer apps to 240K+ combined active users with strong organic Play Store traction and 54M+ tracked engagement events.",
  ],
  focusAreas: [
    "React Native across Android, iOS, and web",
    "Firebase Realtime Database and production monitoring",
    "LLM-powered features in mobile products",
    "Consumer app growth and Play Store distribution",
  ],
};

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getSecondaryProjects() {
  return projects.filter((project) => !project.featured);
}

export const principles = [
  {
    text: "Build products people actually use.",
    description: "Technology is just a tool. The goal is solving real problems for real users.",
  },
  {
    text: "Prefer clean architecture over quick hacks.",
    description: "Maintainability scales. Spaghetti code does not.",
  },
  {
    text: "Measure everything.",
    description: "If you aren't tracking analytics and performance, you're flying blind.",
  },
  {
    text: "Optimize continuously.",
    description: "60fps isn't an accident. It's the result of relentless profiling and optimization.",
  },
  {
    text: "Keep user experience simple.",
    description: "The best interfaces are invisible. Reduce cognitive load wherever possible.",
  },
  {
    text: "Ship, learn, improve.",
    description: "Perfect is the enemy of shipped. Get it in users' hands and iterate rapidly.",
  },
];

export const externalArticles = [
  {
    title: "Drafting Privacy Policies for Indie Mobile Apps: A Plain English Guide",
    date: "2026-07-20",
    description: "What your indie app's privacy policy actually needs to say, why it matters, and how to write one that is honest rather than boilerplate.",
    url: "https://destyastudio.com/journal/indie-app-privacy-policy-guide"
  },
  {
    title: "Designing LLM Conversation Interfaces: Streaming Responses and Loading Animations",
    date: "2026-07-15",
    description: "How to design chat interfaces for language model responses that feel fast and responsive, even when generation takes several seconds.",
    url: "https://destyastudio.com/journal/llm-conversation-interfaces"
  },
  {
    title: "Integrating Groq and Gemini APIs in Mobile Apps: Edge vs. Server Orchestration",
    date: "2026-06-22",
    description: "A practical comparison of calling inference APIs directly from mobile versus routing them through a server, with architecture recommendations for each scenario.",
    url: "https://destyastudio.com/journal/groq-gemini-mobile-api-integration"
  },
  {
    title: "How We Built Trivia Quest AI: Automating Infinite Quiz Content with LLMs",
    date: "2026-06-05",
    description: "An engineering retrospective of building Trivia Quest AI and automating consistent question outputs with large language models.",
    url: "https://destyastudio.com/journal/trivia-quest-ai-development"
  },
  {
    title: "Building Offline-First React Native Apps with Firebase and AsyncStorage",
    date: "2026-01-09",
    description: "Learn how to create resilient, offline-capable mobile apps by syncing Firestore data with React Native's classic AsyncStorage.",
    url: "https://destyastudio.com/journal/offline-first-react-native"
  }
];
