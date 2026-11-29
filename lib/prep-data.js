export const PREP_CURRICULUM = [
  // WEEK 1: Core JS/TS, Outbound Launch, and High-Performance Feeds
  {
    day: 1,
    week: 1,
    title: "JS Execution Context, Event Loop & Two Pointers",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "JS Runtime: Execution Context, Call Stack, Microtask vs Macrotask",
      drills: [
        "Implement Array.prototype.map, filter, reduce from scratch",
        "Two Sum (LeetCode #1)",
        "Valid Anagram (LeetCode #242)",
        "Move Zeroes (LeetCode #283)"
      ],
      links: [
        { label: "Two Sum", url: "https://leetcode.com/problems/two-sum/" },
        { label: "Valid Anagram", url: "https://leetcode.com/problems/valid-anagram/" },
        { label: "Move Zeroes", url: "https://leetcode.com/problems/move-zeroes/" }
      ]
    },
    afternoonRN: {
      topic: "High-Performance Infinite Scrolling Feed",
      task: "Build an infinite-scrolling feed with FlashList/FlatList, pull-to-refresh, empty state, and footer loading spinner.",
      keySkills: ["FlashList", "useCallback", "RefreshControl", "ListEmptyComponent"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Wellfound", "Cutshort", "Instahyre", "LinkedIn"]
    },
    verbalPitch: "Practice the 60-second BPSC sabbatical script aloud 2 times.",
    bedtimeAI: "Prologue & Act I: The Genesis & AI Winters (1950 - 2011)"
  },
  {
    day: 2,
    week: 1,
    title: "Closures, Scopes & Array Manipulation",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "Lexical Scoping, Closures, Currying & Private Variables",
      drills: [
        "Write a memoize(fn) utility with cache expiry",
        "Three Sum (LeetCode #15)",
        "Container With Most Water (LeetCode #11)"
      ],
      links: [
        { label: "3Sum", url: "https://leetcode.com/problems/3sum/" },
        { label: "Container With Most Water", url: "https://leetcode.com/problems/container-with-most-water/" }
      ]
    },
    afternoonRN: {
      topic: "Search Bar with Debounced Auto-Complete",
      task: "Build a real-time search component that queries a mock API with 300ms debounce and displays clearable recent search tags.",
      keySkills: ["useCallback", "custom useDebounce hook", "AsyncStorage", "KeyboardAvoidingView"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Cutshort", "Wellfound", "LinkedIn Jobs"]
    },
    verbalPitch: "Explain Destya Studio tech stack & 99.5% crash-free rate in 45 seconds.",
    bedtimeAI: "Act II: The Deep Learning Renaissance & CNNs/RNNs (2012 - 2016)"
  },
  {
    day: 3,
    week: 1,
    title: "Async JavaScript, Promises & Sliding Window",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "Promises from scratch, async/await error handling & concurrency",
      drills: [
        "Implement custom Promise.all() and Promise.allSettled()",
        "Best Time to Buy and Sell Stock (LeetCode #121)",
        "Longest Substring Without Repeating Characters (LeetCode #3)"
      ],
      links: [
        { label: "Stock Buy/Sell", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
        { label: "Longest Substring", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" }
      ]
    },
    afternoonRN: {
      topic: "Multi-Step Checkout / Profile Wizard",
      task: "Multi-step form with input focus advancement using useRef, validation states, and a persistent draft in AsyncStorage.",
      keySkills: ["useRef focus chain", "KeyboardAvoidingView", "Form validation", "AsyncStorage"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Instahyre", "Wellfound", "LinkedIn Jobs"]
    },
    verbalPitch: "Prepare answer: 'Tell me about a production crash you debugged in React Native.'",
    bedtimeAI: "Act III: The 2017 Transformer Revolution (Attention Is All You Need)"
  },
  {
    day: 4,
    week: 1,
    title: "Rate Limiting (Debounce/Throttle) & String Algorithms",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "Debounce vs Throttle with immediate/leading execution flags",
      drills: [
        "Implement throttle(fn, limit) from scratch",
        "Valid Palindrome (LeetCode #125)",
        "Longest Palindromic Substring (LeetCode #5)"
      ],
      links: [
        { label: "Valid Palindrome", url: "https://leetcode.com/problems/valid-palindrome/" },
        { label: "Longest Palindromic Substring", url: "https://leetcode.com/problems/longest-palindromic-substring/" }
      ]
    },
    afternoonRN: {
      topic: "OTP Verification & Auto-Focus PIN Input",
      task: "Build a 6-digit OTP verification screen with clipboard paste auto-fill and auto-focus advancement across inputs.",
      keySkills: ["useRef arrays", "Clipboard API", "Key events", "Clean UI layout"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Wellfound", "Cutshort", "Twitter/X DMs"]
    },
    verbalPitch: "Explain how you architected Couple Mode in Question Games using Firestore real-time listeners.",
    bedtimeAI: "Act IV: The Rise of Generative Pre-trained Transformers (GPT-1 to GPT-4)"
  },
  {
    day: 5,
    week: 1,
    title: "HashMaps, Frequency Counters & Subarrays",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "HashMaps, Sets, Frequency Counting & Two-Sum Extensions",
      drills: [
        "Group Anagrams (LeetCode #49)",
        "Top K Frequent Elements (LeetCode #347)",
        "Maximum Subarray - Kadane's Algorithm (LeetCode #53)"
      ],
      links: [
        { label: "Group Anagrams", url: "https://leetcode.com/problems/group-anagrams/" },
        { label: "Top K Frequent", url: "https://leetcode.com/problems/top-k-frequent-elements/" },
        { label: "Maximum Subarray", url: "https://leetcode.com/problems/maximum-subarray/" }
      ]
    },
    afternoonRN: {
      topic: "Custom Swipeable List Item (Swipe to Delete / Archive)",
      task: "Build a dismissible list item with swipe-to-delete animation, tactile haptics, and undo snackbar toast.",
      keySkills: ["PanResponder / Gesture Handler", "Animated API", "Haptics", "LayoutAnimation"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Instahyre", "Cutshort", "LinkedIn"]
    },
    verbalPitch: "Practice answering: 'Why React Native instead of Native Kotlin or Swift?'",
    bedtimeAI: "Act V: Under the Hood of a Modern LLM (Embeddings, Tokens & Forward Pass)"
  },
  {
    day: 6,
    week: 1,
    title: "Prototypes, 'this', and Stacks",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "JavaScript Prototype Chain, call/apply/bind, and Stacks",
      drills: [
        "Implement Function.prototype.bind() from scratch",
        "Valid Parentheses (LeetCode #20)",
        "Min Stack (LeetCode #155)"
      ],
      links: [
        { label: "Valid Parentheses", url: "https://leetcode.com/problems/valid-parentheses/" },
        { label: "Min Stack", url: "https://leetcode.com/problems/min-stack/" }
      ]
    },
    afternoonRN: {
      topic: "Custom Bottom Sheet Modal from Scratch",
      task: "Build a multi-snap bottom sheet with drag-down dismissal, backdrop blur, and smooth spring physics.",
      keySkills: ["PanResponder", "Spring physics", "Modal portals", "SafeAreaView"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Wellfound", "Cutshort", "Direct Founder DMs"]
    },
    verbalPitch: "Explain how you maintained 4.5+ rating across 240K+ users as an independent developer.",
    bedtimeAI: "Act VI: The Modern Frontier (Reasoning Models, o1, DeepSeek-R1 & Edge AI)"
  },
  {
    day: 7,
    week: 1,
    title: "Week 1 Review, Timed Coding & Pipeline Audit",
    phase: "Foundation & Pipeline Launch",
    morningDSA: {
      topic: "Timed Mock: 3 Problems in 60 Minutes",
      drills: [
        "Two Sum (#1) + Valid Parentheses (#20) + Stock (#121) timed without looking at notes",
        "Review any problem where you struggled during the week"
      ],
      links: [{ label: "LeetCode Dashboard", url: "https://leetcode.com/problemset/" }]
    },
    afternoonRN: {
      topic: "Timed Machine Coding Drill (90 min)",
      task: "Build a complete mini Crypto/Stock Tracker screen from scratch: live search, price list, pull-to-refresh, favorite toggle.",
      keySkills: ["End-to-end screen speed", "Error boundaries", "TypeScript interfaces"]
    },
    outbound: {
      appsGoal: 15,
      dmsGoal: 5,
      platforms: ["Review Week 1 response rates", "Follow up on sent applications"]
    },
    verbalPitch: "Full 10-minute recorded mock phone screen with self-critique.",
    bedtimeAI: "Act VII: The Era of Autonomous Agents & Systems (MCP, Tool Use)"
  },

  // WEEK 2: New Architecture, Deep React, and Fast Linked Lists / Trees
  {
    day: 8,
    week: 2,
    title: "Linked Lists & Fast/Slow Pointers",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "Linked List operations and cycle detection",
      drills: [
        "Reverse Linked List (LeetCode #206)",
        "Linked List Cycle (LeetCode #141)",
        "Merge Two Sorted Lists (LeetCode #21)"
      ],
      links: [
        { label: "Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/" },
        { label: "Cycle Detection", url: "https://leetcode.com/problems/linked-list-cycle/" },
        { label: "Merge Sorted Lists", url: "https://leetcode.com/problems/merge-two-sorted-lists/" }
      ]
    },
    afternoonRN: {
      topic: "React Native New Architecture: JSI vs Bridge",
      task: "Deep dive study + build a side-by-side benchmark test demonstrating synchronous JSI execution vs asynchronous bridge overhead.",
      keySkills: ["JSI", "Fabric", "TurboModules", "Hermes Profiler"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Cutshort", "Wellfound", "Instahyre"] },
    verbalPitch: "Deliver a 3-minute explanation of JSI, Fabric, and TurboModules suitable for a Staff/Lead round.",
    bedtimeAI: "Act VIII: The Landscape of Tomorrow & How to Leverage AI in Every Field"
  },
  {
    day: 9,
    week: 2,
    title: "React Internals: Fiber, Reconciliation & State Batches",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "React 19 Fiber architecture, synthetic events, and render batching",
      drills: [
        "Implement a custom useState and useEffect simulator in plain JS",
        "Evaluate re-render pitfalls with object/array dependencies"
      ],
      links: [{ label: "React Fiber Architecture", url: "https://github.com/acdlite/react-fiber-architecture" }]
    },
    afternoonRN: {
      topic: "Offline Cache Management & Cache-First Feed",
      task: "Build an offline-first article feed that displays cached articles instantly and updates in the background upon network availability.",
      keySkills: ["TanStack Query", "AsyncStorage", "NetInfo", "Optimistic updates"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["LinkedIn Jobs", "Wellfound"] },
    verbalPitch: "Explain how you solved offline gameplay prompts in Question Games.",
    bedtimeAI: "Review Act III (Transformers) with focus on Queries, Keys, and Values"
  },
  {
    day: 10,
    week: 2,
    title: "Fast Monotonic Stacks & Queues",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "Monotonic stacks and queue patterns",
      drills: [
        "Daily Temperatures (LeetCode #739)",
        "Implement Queue using Stacks (LeetCode #232)"
      ],
      links: [
        { label: "Daily Temperatures", url: "https://leetcode.com/problems/daily-temperatures/" },
        { label: "Queue using Stacks", url: "https://leetcode.com/problems/implement-queue-using-stacks/" }
      ]
    },
    afternoonRN: {
      topic: "Physics Deceleration Wheel (Math & SVG)",
      task: "Build a standalone vector SVG circle with dynamic sectors and exponential easing physics (Easing.out(Easing.exp)).",
      keySkills: ["react-native-svg", "Polar to cartesian coordinates", "Easing math"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Cutshort", "Instahyre"] },
    verbalPitch: "Explain how you locked 60fps wheel spin animations in Spinny on low-end Android devices.",
    bedtimeAI: "Review Act IV (RLHF and Aligning Models)"
  },
  {
    day: 11,
    week: 2,
    title: "Binary Search Essentials",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "Binary Search boundary conditions and log(n) searching",
      drills: [
        "Binary Search (LeetCode #704)",
        "Search a 2D Matrix (LeetCode #74)",
        "Find Minimum in Rotated Sorted Array (LeetCode #153)"
      ],
      links: [
        { label: "Binary Search", url: "https://leetcode.com/problems/binary-search/" },
        { label: "2D Matrix", url: "https://leetcode.com/problems/search-a-2d-matrix/" },
        { label: "Find Min Rotated", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" }
      ]
    },
    afternoonRN: {
      topic: "Push Notifications (FCM) & Deep Link Routing",
      task: "Set up Expo Notifications and Expo Linking handling universal URL schemes and background notification taps.",
      keySkills: ["FCM", "Expo Linking", "Deep links", "App state"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Wellfound", "LinkedIn"] },
    verbalPitch: "Explain your experience setting up App Links and universal linking for mobile user acquisition.",
    bedtimeAI: "Review Act V (Tokenization & Temperature)"
  },
  {
    day: 12,
    week: 2,
    title: "Trees: Traversals, Depths & Inversions",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "Binary Tree DFS (Pre, In, Post-order) and BFS",
      drills: [
        "Invert Binary Tree (LeetCode #226)",
        "Maximum Depth of Binary Tree (LeetCode #104)",
        "Same Tree (LeetCode #100)"
      ],
      links: [
        { label: "Invert Binary Tree", url: "https://leetcode.com/problems/invert-binary-tree/" },
        { label: "Max Depth", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
        { label: "Same Tree", url: "https://leetcode.com/problems/same-tree/" }
      ]
    },
    afternoonRN: {
      topic: "Dynamic Quiz Engine with Structured LLM Schemas",
      task: "Build a dynamic quiz countdown screen that fetches questions from an API with strict schema validation and error fallbacks.",
      keySkills: ["Zod / JSON schema", "Countdown timer state machine", "Lottie animations"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Cutshort", "Twitter/X DMs"] },
    verbalPitch: "Explain how you prevented runtime JSON parse crashes with Gemini API responses in Trivia Quest AI.",
    bedtimeAI: "Review Act VI (Test-time compute & Chain of Thought)"
  },
  {
    day: 13,
    week: 2,
    title: "Trees: Level Order Traversal & Subtrees",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "BFS Queue-based level traversal and subtree comparisons",
      drills: [
        "Binary Tree Level Order Traversal (LeetCode #102)",
        "Subtree of Another Tree (LeetCode #572)",
        "Lowest Common Ancestor of a BST (LeetCode #235)"
      ],
      links: [
        { label: "Level Order Traversal", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
        { label: "Subtree of Another Tree", url: "https://leetcode.com/problems/subtree-of-another-tree/" }
      ]
    },
    afternoonRN: {
      topic: "Custom Audio & Haptic Feedback Engine",
      task: "Build an interactive tactile slider/toggle component triggering distinct physical haptic patterns and sounds on state changes.",
      keySkills: ["expo-haptics", "expo-audio", "Audio latency", "Physical UX"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Instahyre", "Wellfound"] },
    verbalPitch: "Describe how you design tactile micro-interactions that elevate app retention.",
    bedtimeAI: "Review Act VII (Autonomous Agents & MCP)"
  },
  {
    day: 14,
    week: 2,
    title: "Week 2 Review & Timed Coding Challenge",
    phase: "Core Architecture & Data Structures",
    morningDSA: {
      topic: "Midway DSA Assessment (3 Random Problems Timed)",
      drills: [
        "Solve 1 Array, 1 Stack, and 1 Tree problem in 75 minutes without assistance",
        "Log errors in your personal mistake ledger"
      ],
      links: [{ label: "LeetCode Blind 75", url: "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions" }]
    },
    afternoonRN: {
      topic: "Full App Screen Speed Run (90 min)",
      task: "Build an e-commerce Product Details Page: image carousel, variant selector chips, accordion details, add-to-cart bottom bar.",
      keySkills: ["Carousel layouts", "Scrollview coordinate math", "Elevations & shadows"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Week 2 application audit & follow-ups"] },
    verbalPitch: "Practice answering: 'What is your salary expectation?' using high-leverage market anchoring.",
    bedtimeAI: "Re-read Epilogue: The Builder's Mindset"
  },

  // WEEK 3: Mobile System Design, Advanced State, and Live Interview Acceleration
  {
    day: 15,
    week: 3,
    title: "Recursion, Backtracking & Object Flattening",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Recursive call stack and object exploration",
      drills: [
        "Implement deepClone(obj) and flattenObject(obj) handling circular references",
        "Subsets (LeetCode #78)",
        "Permutations (LeetCode #46)"
      ],
      links: [
        { label: "Subsets", url: "https://leetcode.com/problems/subsets/" },
        { label: "Permutations", url: "https://leetcode.com/problems/permutations/" }
      ]
    },
    afternoonRN: {
      topic: "Mobile System Design 1: Real-Time Chat & Multiplayer",
      task: "Architect an offline-first messaging client: WebSocket/Firestore sync, message queue, read receipts, optimistic delivery, media caching.",
      keySkills: ["Sync reconciliation", "Message queues", "Memory management"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Wellfound", "Cutshort"] },
    verbalPitch: "Walk through the architectural trade-offs of WebSockets vs Server-Sent Events vs Firestore listeners on mobile battery life.",
    bedtimeAI: "Study: On-Device LLMs vs Cloud API trade-offs for consumer apps"
  },
  {
    day: 16,
    week: 3,
    title: "Dynamic Programming: 1D Memoization",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "1D Dynamic Programming: Recursion to Memoization to Tabulation",
      drills: [
        "Climbing Stairs (LeetCode #70)",
        "House Robber (LeetCode #198)",
        "Coin Change (LeetCode #322)"
      ],
      links: [
        { label: "Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/" },
        { label: "House Robber", url: "https://leetcode.com/problems/house-robber/" },
        { label: "Coin Change", url: "https://leetcode.com/problems/coin-change/" }
      ]
    },
    afternoonRN: {
      topic: "Mobile System Design 2: Offline-First Architecture & Sync",
      task: "Design an offline-first mobile architecture for an expense tracker or field inspection app: local storage, delta sync, conflict resolution.",
      keySkills: ["Last-write-wins vs CRDTs", "SQLite/WatermelonDB", "Background sync workers"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Instahyre", "LinkedIn Jobs"] },
    verbalPitch: "Explain how you handle conflict resolution when two users edit the same entity while offline.",
    bedtimeAI: "Study: Token economy, context window management, and KV caching"
  },
  {
    day: 17,
    week: 3,
    title: "Graph Fundamentals (BFS / DFS)",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Adjacency lists, visited sets, and graph traversal",
      drills: [
        "Number of Islands (LeetCode #200)",
        "Clone Graph (LeetCode #133)"
      ],
      links: [
        { label: "Number of Islands", url: "https://leetcode.com/problems/number-of-islands/" },
        { label: "Clone Graph", url: "https://leetcode.com/problems/clone-graph/" }
      ]
    },
    afternoonRN: {
      topic: "Mobile System Design 3: App Performance & Startup Time",
      task: "Analyze and document cold start optimization: Hermes bytecode pre-compilation, bundle splitting, lazy module loading, image pre-fetching.",
      keySkills: ["TTI (Time to Interactive)", "Systrace / Flipper", "Hermes profiler", "Bundle analyzer"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Wellfound", "Cutshort", "Twitter/X DMs"] },
    verbalPitch: "Explain how you cut app launch time by 30% in production.",
    bedtimeAI: "Study: Multimodal AI architecture (Vision transformers + LLMs)"
  },
  {
    day: 18,
    week: 3,
    title: "Tries & Prefix Search",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Trie data structure for auto-complete and prefix lookups",
      drills: [
        "Implement Trie (Prefix Tree) (LeetCode #208)",
        "Design Add and Search Words Data Structure (LeetCode #211)"
      ],
      links: [{ label: "Implement Trie", url: "https://leetcode.com/problems/implement-trie-prefix-tree/" }]
    },
    afternoonRN: {
      topic: "Security, Keychain & Biometric Authentication",
      task: "Implement secure auth storage via react-native-keychain, biometric unlock (FaceID/Fingerprint), and JWT auto-refresh rotation interceptors.",
      keySkills: ["Keychain/Keystore", "LocalAuthentication", "Axios interceptors", "JWT refresh flow"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["LinkedIn", "Instahyre"] },
    verbalPitch: "Explain the security differences between AsyncStorage and iOS Keychain / Android Keystore.",
    bedtimeAI: "Study: Synthetic data generation and RLVR (Reinforcement Learning from Verifiable Rewards)"
  },
  {
    day: 19,
    week: 3,
    title: "Intervals & Sorting Algorithms",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Interval overlapping, merge intervals, and sorting logic",
      drills: [
        "Merge Intervals (LeetCode #56)",
        "Non-overlapping Intervals (LeetCode #435)",
        "Insert Interval (LeetCode #57)"
      ],
      links: [
        { label: "Merge Intervals", url: "https://leetcode.com/problems/merge-intervals/" },
        { label: "Non-overlapping", url: "https://leetcode.com/problems/non-overlapping-intervals/" }
      ]
    },
    afternoonRN: {
      topic: "CI/CD Automation & Store Distribution Pipelines",
      task: "Document your EAS build pipeline, GitHub Actions workflow, Google Play Developer API promotion scripts, and TestFlight release cadence.",
      keySkills: ["Expo EAS", "Fastlane", "Play Console track automation", "Semantic versioning"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Cutshort", "Wellfound"] },
    verbalPitch: "Explain how you cut release overhead by 40% using automated Google Play API deployment scripts.",
    bedtimeAI: "Study: Agentic coding architectures (Antigravity, Cursor, Devin)"
  },
  {
    day: 20,
    week: 3,
    title: "Heap / Priority Queue Basics",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Min Heap and Max Heap concepts for Top-K queries",
      drills: [
        "Kth Largest Element in an Array (LeetCode #215)",
        "Find Median from Data Stream (LeetCode #295) (Concept Review)"
      ],
      links: [{ label: "Kth Largest", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }]
    },
    afternoonRN: {
      topic: "Native Modules Bridge (Java/Kotlin & Swift)",
      task: "Review how to write a custom TurboModule in Kotlin for Android and Swift for iOS, registering it with Codegen specs.",
      keySkills: ["Codegen specs", "TurboModuleRegistry", "Platform specific native code"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Instahyre", "LinkedIn Jobs"] },
    verbalPitch: "Walk through writing a native Android Java module when an Expo module doesn't exist.",
    bedtimeAI: "Review: What is AGI and what are current compute bottlenecks?"
  },
  {
    day: 21,
    week: 3,
    title: "Week 3 Mock Loop & Pipeline Push",
    phase: "System Design & Live Interviews",
    morningDSA: {
      topic: "Full 2-Hour Live Coding Simulation",
      drills: [
        "Solve 2 medium problems without looking at syntax reference",
        "Explain time and space complexity ($O(N)$, $O(1)$) out loud as you type"
      ],
      links: [{ label: "Interview Simulation", url: "https://leetcode.com/assessment/" }]
    },
    afternoonRN: {
      topic: "System Design Whiteboard Mock",
      task: "Whiteboard the entire architecture of an Instagram/TikTok feed on an A4 sheet: network caching, video pre-buffering, memory limits.",
      keySkills: ["System design communication", "Trade-off analysis", "Bottleneck identification"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Follow up with all active recruiter leads"] },
    verbalPitch: "Conduct a 45-minute behavioral mock using STAR method (Situation, Task, Action, Result).",
    bedtimeAI: "Review Chapter: The Era of Autonomous Agents"
  },

  // WEEK 4: Offer Conversion, Live Rounds, and Closing
  {
    day: 22,
    week: 4,
    title: "Live Round Polish: JavaScript Quirks & Edge Cases",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Rapid-fire JS interview questions: Event delegation, coercion, Map vs WeakMap, garbage collection",
      drills: ["Review top 30 JS tricky interview snippets", "Implement EventEmitter from scratch"],
      links: [{ label: "JavaScript Questions", url: "https://github.com/lydiahallie/javascript-questions" }]
    },
    afternoonRN: {
      topic: "Live Coding Under Time Pressure",
      task: "Build a responsive Audio Player component with scrub bar, play/pause state, and track metadata in 45 minutes.",
      keySkills: ["Audio state", "Slider scrubbing", "Clean UI"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Active interviews + aggressive new applications"] },
    verbalPitch: "Deliver your closing pitch: 'Why I will deliver value to your team within week 1.'",
    bedtimeAI: "Review: How to use AI in business and startup growth"
  },
  {
    day: 23,
    week: 4,
    title: "Behavioral Mastery & Architecture Defense",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Review personal mistake ledger across all 35 LeetCode problems",
      drills: ["Re-solve any 3 problems you previously struggled with from scratch"],
      links: [{ label: "LeetCode Blind 75", url: "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions" }]
    },
    afternoonRN: {
      topic: "Production Failure Scenarios & Post-Mortems",
      task: "Write down 3 detailed production post-mortems from your past apps: Root Cause, Immediate Mitigation, Long-Term Prevention.",
      keySkills: ["Sentry telemetry", "Crashlytics", "Post-mortem communication"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Follow-up DMs to founders who viewed your LinkedIn"] },
    verbalPitch: "Answer: 'Tell me about a time you had a technical disagreement with a teammate.'",
    bedtimeAI: "Review: Ethical implications and alignment in frontier AI"
  },
  {
    day: 24,
    week: 4,
    title: "Live Screenings & Fast Component Assembly",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "String and Array speed drills (under 15 mins per problem)",
      drills: ["Two Sum, Valid Anagram, Longest Substring, Reverse Linked List speed run"],
      links: [{ label: "LeetCode Top Interview Questions", url: "https://leetcode.com/problemset/all/" }]
    },
    afternoonRN: {
      topic: "Production App Architecture Walkthrough",
      task: "Practice walking through the codebase of Question Games or Spinny line-by-line via screen share as if presenting to a VP of Engineering.",
      keySkills: ["Code walkthrough clarity", "Design pattern rationale", "Technical depth"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Cutshort", "Wellfound"] },
    verbalPitch: "Explain how you optimize memory usage on low-end Android devices.",
    bedtimeAI: "Review: The future of mobile apps in an agentic world"
  },
  {
    day: 25,
    week: 4,
    title: "Salary Negotiation & Offer Evaluation",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Async concurrency and event loop deep questions",
      drills: ["Implement async task queue with concurrency limit pLimit(concurrency)"],
      links: [{ label: "p-limit on GitHub", url: "https://github.com/sindresorhus/p-limit" }]
    },
    afternoonRN: {
      topic: "Take-Home Assignment Best Practices",
      task: "Review standards for take-home tests: Clean README, setup instructions, architectural decisions log, unit test coverage with Jest.",
      keySkills: ["Jest unit tests", "README documentation", "Code polish"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Active pipeline follow-ups"] },
    verbalPitch: "Practice the 3 golden rules of salary negotiation: Never give the first number, anchor to market value, negotiate total package.",
    bedtimeAI: "Review: AI and the future of human work"
  },
  {
    day: 26,
    week: 4,
    title: "High-Frequency Practice & Polish",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Top 10 most common Indian tech startup screening problems review",
      drills: ["Two Sum, Group Anagrams, Valid Parentheses, Max Subarray, Merge Intervals"],
      links: [{ label: "Top 100 Liked Questions", url: "https://leetcode.com/problemset/all/?listId=79h8rn6" }]
    },
    afternoonRN: {
      topic: "Live Mock Machine Coding with a Friend or Self-Recording",
      task: "Record yourself building a complete functional Todo App with priority tags, search filter, and persistent storage in 45 minutes.",
      keySkills: ["Live communication while coding", "Time management", "Defensive coding"]
    },
    outbound: { appsGoal: 15, dmsGoal: 5, platforms: ["Active interviews & closing"] },
    verbalPitch: "Deliver your full 60-second career narrative flawlessly.",
    bedtimeAI: "Reflect on how much you have learned over the last 26 days"
  },
  {
    day: 27,
    week: 4,
    title: "Final Interview Rounds & Offer Closing",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Light problem solving & confidence building",
      drills: ["Pick 2 favorite problems and solve them cleanly with optimal space/time"],
      links: [{ label: "LeetCode Dashboard", url: "https://leetcode.com/" }]
    },
    afternoonRN: {
      topic: "Company Deep Dives",
      task: "Research the exact tech stack, mobile app, and recent product launches of companies you have upcoming interviews with.",
      keySkills: ["Company research", "Asking great questions to hiring managers"]
    },
    outbound: { appsGoal: 10, dmsGoal: 5, platforms: ["Closing active stages"] },
    verbalPitch: "Prepare 5 sharp, thoughtful questions to ask the CTO/Interviewer.",
    bedtimeAI: "Relaxation and mental reset"
  },
  {
    day: 28,
    week: 4,
    title: "Closing the Deal & Contract Review",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Rapid mental walk-through of all data structures and their trade-offs",
      drills: ["Array vs LinkedList, HashMap vs BST, Stack vs Queue"],
      links: [{ label: "Big-O Cheat Sheet", url: "https://www.bigocheatsheet.com/" }]
    },
    afternoonRN: {
      topic: "Final Tech Assessment Review",
      task: "Review and polish any pending take-home tests or technical submissions.",
      keySkills: ["Git commits quality", "Clean code", "Production readiness"]
    },
    outbound: { appsGoal: 10, dmsGoal: 5, platforms: ["Follow-up with HR & hiring managers"] },
    verbalPitch: "Review final negotiation scripts.",
    bedtimeAI: "Reading for pleasure"
  },
  {
    day: 29,
    week: 4,
    title: "Offer Evaluation & Decision Matrix",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Maintenance mode: Solve 1 problem to keep the mind sharp",
      drills: ["1 Medium problem of choice"],
      links: [{ label: "LeetCode", url: "https://leetcode.com/" }]
    },
    afternoonRN: {
      topic: "Transition Planning",
      task: "Plan your day-1 onboarding strategy for your new engineering role.",
      keySkills: ["Codebase assimilation", "First 30-day impact"]
    },
    outbound: { appsGoal: 5, dmsGoal: 5, platforms: ["Finalizing offers"] },
    verbalPitch: "Accepting an offer with professionalism and enthusiasm.",
    bedtimeAI: "Celebrate your discipline and progress"
  },
  {
    day: 30,
    week: 4,
    title: "Day 30: Goal Achieved & Next Chapter",
    phase: "Offer Conversion & Closing",
    morningDSA: {
      topic: "Reflection & Celebration",
      drills: ["Review the 30-day journey from Day 1 to Day 30"],
      links: []
    },
    afternoonRN: {
      topic: "Engineering Setup",
      task: "Configure your development environment for your new role.",
      keySkills: ["Git workflows", "SSH keys", "Productivity tooling"]
    },
    outbound: { appsGoal: 0, dmsGoal: 0, platforms: ["Sign offer letter"] },
    verbalPitch: "You did it.",
    bedtimeAI: "You are now a seasoned, resilient engineer ready to ship."
  }
];
