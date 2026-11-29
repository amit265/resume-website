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
    logo: "/assets/destyastudio-logo.png",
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
    graphicImage: "/assets/apps/spin-the-wheel/icon.png",
    featured: true,
    hasCaseStudy: true,
    screenshots: ["/assets/apps/spin-the-wheel/screenshots/screenshot_1.webp"],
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
    graphicImage: "/assets/apps/question-games/icon.png",
    featured: true,
    hasCaseStudy: true,
    screenshots: [
      "/assets/apps/question-games/screenshots/screenshot_1.webp"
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
    url: "https://github.com/amit265/r-trivia-quiz-ai",
    live: "https://play.google.com/store/apps/details?id=com.coderespite.triviaquestai",
    appStore: "https://apps.apple.com/us/app/trivia-quest-ai-brain-quiz/id6760843431",
    quickView: "https://trivia-quest-ai.vercel.app/",
    graphicImage: "/assets/apps/trivia-quest-ai/icon.png",
    featured: true,
    hasCaseStudy: true,
    screenshots: ["/assets/apps/trivia-quest-ai/screenshots/screenshot_1.webp"],
    seoKeywords: [
      "Trivia Quest AI",
      "Google Gemini React Native quiz",
      "AI mobile app developer",
    ],
  },
];

export const caseStudies = {
  "spin-the-wheel": {
    title: "Spinny: Random Picker Wheel",
    subtitle: "Lightweight vector wheel decision maker with physics deceleration and audio/haptics",
    problem:
      "Most decision wheel apps on the market suffer from heavy webview frames, rigid slice configurations, and intrusive ads. Users needed a fast, tactile utility for board games, meal choices, and classroom activities with instant customization.",
    role: [
      "Lead React Native developer",
      "Engineered mathematical SVG arc layouts and exponential deceleration physics",
      "Integrated multi-language localization supporting 7 languages and audio/haptics",
    ],
    architecture: [
      "React Native + Expo 53 for cross-platform iOS, Android, and Web delivery",
      "Dynamic polar-to-cartesian SVG path rendering via react-native-svg for crisp vector slices",
      "Exponential easing physics curves (Easing.out(Easing.exp)) running smoothly under Hermes engine",
      "AsyncStorage for local persistence of custom wheel categories and user entries",
      "Synchronized physical feedback on spin ticks via expo-audio and expo-haptics",
    ],
    challenges: [
      {
        title: "Vector slice rendering",
        detail:
          "Dynamic slice counts and varying text lengths caused visual clipping on standard canvases. Engineered mathematical polar-to-cartesian SVG path generators calculating dynamic text rotations and centroid placements for any slice count.",
      },
      {
        title: "Deceleration physics",
        detail:
          "Users expected the wheel to spin and decelerate realistically without sudden stops. Tuned exponential velocity decays and calculated winning sector offsets mathematically from the final rotation angle.",
      },
    ],
    outcome: [
      "Shipped to Apple App Store and Google Play",
      "7-language localization engine supporting EN, ES, DE, FR, PT, HI, and ID",
      "Consistent 60fps spin animations across budget and flagship mobile devices",
    ],
    techStack: "React Native, Expo, react-native-svg, Audio/Haptics, Hermes",
    live: "https://play.google.com/store/apps/details?id=com.mindcraftlearning.spinthewheel",
    appStore: "https://apps.apple.com/us/app/spinny-random-picker-wheel/id6760378786",
    graphicImage: "/assets/apps/spin-the-wheel/icon.png",
    screenshots: ["/assets/apps/spin-the-wheel/screenshots/screenshot_1.webp"],
  },
  "trivia-quest-ai": {
    title: "Trivia Quest: AI Quiz Generator",
    subtitle: "Dynamic trivia platform generating infinite quizzes via Google Gemini SDK",
    problem:
      "Traditional trivia games rely on static question databases that players quickly exhaust. Manual authoring across varied categories is slow and unscalable. The product needed infinite, on-demand question generation while remaining private and fast.",
    role: [
      "Lead Developer",
      "Integrated Google Generative AI (Gemini SDK) for on-the-fly multi-category quiz generation",
      "Engineered gameplay scoring state machine, timer animations, and local progress tracking",
    ],
    architecture: [
      "React Native + Expo Router for cross-platform iOS and Android delivery",
      "Google Generative AI SDK (Gemini) with structured JSON schemas for reliable question output",
      "Local-first profile and progress storage private by default without mandatory cloud signups",
      "Lottie React Native animations and sound effects for engaging gamified milestones",
      "Firebase for opt-in global leaderboards and score tracking",
    ],
    challenges: [
      {
        title: "Structured JSON schema enforcement",
        detail:
          "Standard LLM output can include conversational chatter or malformed keys. Applied strict Gemini JSON response schema enforcement and defensive client-side parsing to guarantee zero runtime crashes.",
      },
      {
        title: "Gameplay responsiveness",
        detail:
          "Generating multi-question trivia sets on demand required minimizing waiting time. Implemented structured prompt templates and concurrent API calls to ensure questions are validated and ready before the countdown ends.",
      },
    ],
    outcome: [
      "Shipped to Apple App Store and Google Play",
      "Infinite replayability across 9 categories without manual content authoring",
      "Private-by-default architecture keeping personal progress securely on the device",
    ],
    techStack: "React Native, Google Gemini SDK, Lottie, Firebase, Expo",
    live: "https://play.google.com/store/apps/details?id=com.coderespite.triviaquestai",
    appStore: "https://apps.apple.com/us/app/trivia-quest-ai-brain-quiz/id6760843431",
    graphicImage: "/assets/apps/trivia-quest-ai/icon.png",
    screenshots: ["/assets/apps/trivia-quest-ai/screenshots/screenshot_1.webp"],
  },
  "question-games": {
    title: "AI Icebreaker: Question Games",
    subtitle: "Conversational party game with partner Couple Mode, curated decks, and Groq AI follow-ups",
    problem:
      "Icebreaker and social party games often feel rigid with repetitive question decks, no shared partner experiences, and high barrier-to-entry requiring complex accounts and logins. The product needed to feel alive in group and partner settings without requiring mandatory sign-up.",
    role: [
      "Lead React Native Developer",
      "Architected Firestore real-time listener synchronization for Couple Mode and reactions",
      "Integrated Groq Cloud API (Llama 3.1) for dynamic question and follow-up generation",
    ],
    architecture: [
      "React Native with Expo Router and New Architecture enabled",
      "Firebase Firestore real-time snapshot listeners for instant live reactions and timeline synchronization",
      "Groq Cloud API (Llama 3.1) for low-latency dynamic follow-up prompt generation",
      "Shopify FlashList for high-performance memory-efficient category feeds",
      "TanStack React Query for reliable caching and network state management",
      "Sentry and Firebase Crashlytics for production error telemetry and 99.5%+ crash-free sessions",
    ],
    firebaseDetails: [
      "Live snapshot listeners stream partner reactions and game choices without manual polling",
      "Optimistic client updates ensure instantaneous UI responsiveness even on high-latency mobile networks",
      "Zero-login anonymous access allowing users to start playing immediately",
    ],
    challenges: [
      {
        title: "Real-time state synchronization",
        detail:
          "Partner mode required instant reaction delivery without burning bandwidth. Implemented targeted Firestore document listeners scoped strictly to active session IDs with automatic cleanup.",
      },
      {
        title: "LLM response latency",
        detail:
          "Waiting for generative AI in group party settings can kill conversational momentum. Utilized Groq Cloud API with Llama 3.1 8B, delivering generated follow-up prompts in under 800ms.",
      },
      {
        title: "List performance on low-end devices",
        detail:
          "Hundreds of category cards caused frame drops when scrolling standard FlatLists. Migrated to Shopify FlashList with cell recycling, reducing memory footprint by 40%.",
      },
    ],
    outcome: [
      "Shipped to Google Play and Apple App Store",
      "99.5%+ crash-free session rate across production releases",
      "Seamless multi-mode experience across Couples, Deep Talk, and Party decks",
    ],
    techStack: "React Native, Firestore, Groq (Llama 3.1), FlashList, TanStack Query, Expo",
    live: "https://play.google.com/store/apps/details?id=com.mindcraftlearning.questiongames",
    appStore: "https://apps.apple.com/us/app/ai-icebreaker-question-games/id6759521053",
    graphicImage: "/assets/apps/question-games/icon.png",
    screenshots: [
      "/assets/apps/question-games/screenshots/screenshot_1.webp"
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
    cert_link: "/assets/certificates/react.jpg",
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
