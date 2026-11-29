export const PREP_START_DATE = '2026-11-30';

export const PREP_CURRICULUM = [
  {
    "day": 1,
    "date": "2026-11-30",
    "formattedDate": "Mon, Nov 30",
    "week": 1,
    "title": "Day 1: JS Execution Context, Event Loop & Two Pointers",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "JS Runtime: Execution Context, Call Stack, Microtask vs Macrotask",
      "drills": [
        "Implement Array.prototype.map, filter, reduce from scratch",
        "Two Sum (LeetCode #1)",
        "Valid Anagram (LeetCode #242)",
        "Move Zeroes (LeetCode #283)"
      ],
      "links": [
        {
          "label": "Two Sum",
          "url": "https://leetcode.com/problems/two-sum/"
        },
        {
          "label": "Valid Anagram",
          "url": "https://leetcode.com/problems/valid-anagram/"
        },
        {
          "label": "Move Zeroes",
          "url": "https://leetcode.com/problems/move-zeroes/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the React Native New Architecture, and why did the industry move away from the Bridge?",
          "keyPoints": [
            "Old Bridge relied on asynchronous JSON serialization over a message queue",
            "JSI (JavaScript Interface) allows direct synchronous C++ memory references",
            "Fabric replaces UIManager with an immutable C++ shadow tree and Yoga layout",
            "TurboModules enable lazy loading instead of eager initialization on app startup"
          ],
          "trap": "Do not just say 'it is faster'. Explain the memory, thread safety, and synchronous layout measuring advantages."
        },
        {
          "type": "JavaScript",
          "question": "Explain the JavaScript Event Loop, Call Stack, Microtasks (Promises), and Macrotasks (setTimeout).",
          "keyPoints": [
            "Call Stack executes synchronous frames to completion",
            "Microtask queue (Promise.then, queueMicrotask) drains completely before ANY macrotask executes",
            "Macrotask queue (setTimeout, setInterval, I/O) executes one task per turn before re-checking microtasks"
          ],
          "trap": "Confusing setTimeout(fn, 0) with synchronous execution; forgetting that microtasks starve macrotasks."
        },
        {
          "type": "Behavioral",
          "question": "Walk me through your career path, the 2022-2024 sabbatical, and your return to tech.",
          "keyPoints": [
            "Frame 2018-2021: 5 native Android apps, 240K+ users, 54M+ events, self-driven growth",
            "Frame Sabbatical: BPSC Mains 3x consecutive attempts - extreme discipline, analytical rigor, continuous coding in TS/RN",
            "Frame Destya Studio: Lead RN dev shipping 5+ production apps with AI and real-time Firestore"
          ],
          "trap": "Never sound defensive or apologetic about competitive exam preparation. Treat it as proof of top-percentile mental stamina."
        }
      ]
    },
    "afternoonRN": {
      "topic": "High-Performance Infinite Scrolling Feed",
      "task": "Build an infinite-scrolling feed with FlashList/FlatList, pull-to-refresh, empty state, and footer loading spinner.",
      "keySkills": [
        "FlashList",
        "useCallback",
        "RefreshControl",
        "ListEmptyComponent"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 1 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Prologue & Act I: The Genesis & AI Winters (1950 - 2011)"
  },
  {
    "day": 2,
    "date": "2026-12-01",
    "formattedDate": "Tue, Dec 01",
    "week": 1,
    "title": "Day 2: Closures, Scopes & Array Manipulation",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "Lexical Scoping, Closures, Currying & Private Variables",
      "drills": [
        "Write a memoize(fn) utility with cache expiry",
        "Three Sum (LeetCode #15)",
        "Container With Most Water (LeetCode #11)"
      ],
      "links": [
        {
          "label": "3Sum",
          "url": "https://leetcode.com/problems/3sum/"
        },
        {
          "label": "Container With Most Water",
          "url": "https://leetcode.com/problems/container-with-most-water/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "Why does a FlatList or FlashList drop frames during fast scrolling, and how do you optimize it?",
          "keyPoints": [
            "FlatList unmounts off-screen items but recreates views; FlashList recycles cell instances (like Android RecyclerView)",
            "Use getItemLayout for constant-height items to eliminate dynamic measurement overhead",
            "Ensure stable keyExtractor and memoized renderItem callbacks (useCallback)",
            "Reduce maxToRenderPerBatch and windowSize to limit memory pressure"
          ],
          "trap": "Blaming React Native instead of improper state re-renders and unmemoized inline functions."
        },
        {
          "type": "JavaScript",
          "question": "What is a Closure in JavaScript, and how can it cause accidental memory leaks?",
          "keyPoints": [
            "A closure is a function bundled with references to its surrounding lexical environment",
            "Inner functions retain access to outer variables even after the outer function has returned",
            "Memory leaks occur when long-lived listeners, timers, or global caches hold references to large outer scopes"
          ],
          "trap": "Giving an abstract textbook definition without pointing out real React useEffect cleanup hazards."
        },
        {
          "type": "Behavioral",
          "question": "Tell me about a production crash you encountered and how you diagnosed and resolved it.",
          "keyPoints": [
            "State the metric impact (e.g. 99.5% crash-free session target)",
            "Identify telemetry tool (Sentry breadcrumbs or Firebase Crashlytics stack trace)",
            "Explain root cause (e.g. unexpected null in third-party API payload or native memory leak)",
            "Explain fix + regression test added"
          ],
          "trap": "Saying 'I never had production crashes' or blaming a junior teammate."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Search Bar with Debounced Auto-Complete",
      "task": "Build a real-time search component that queries a mock API with 300ms debounce and displays clearable recent search tags.",
      "keySkills": [
        "useCallback",
        "custom useDebounce hook",
        "AsyncStorage",
        "KeyboardAvoidingView"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 2 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act II: The Deep Learning Renaissance & CNNs/RNNs (2012 - 2016)"
  },
  {
    "day": 3,
    "date": "2026-12-02",
    "formattedDate": "Wed, Dec 02",
    "week": 1,
    "title": "Day 3: Async JavaScript, Promises & Sliding Window",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "Promises from scratch, async/await error handling & concurrency",
      "drills": [
        "Implement custom Promise.all() and Promise.allSettled()",
        "Best Time to Buy and Sell Stock (LeetCode #121)",
        "Longest Substring Without Repeating Characters (LeetCode #3)"
      ],
      "links": [
        {
          "label": "Stock Buy/Sell",
          "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
        },
        {
          "label": "Longest Substring",
          "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you handle offline resilience and state synchronization in a consumer mobile app?",
          "keyPoints": [
            "Distinguish between ephemeral UI state, server cache (TanStack Query), and persistent local state (AsyncStorage/MMKV)",
            "Implement optimistic UI updates with automatic rollback on network failure",
            "Use NetInfo state listeners to trigger background retry queues when connection resumes"
          ],
          "trap": "Assuming internet is always reliable; storing massive binary media directly in AsyncStorage."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between Promise.all(), Promise.allSettled(), Promise.race(), and Promise.any()?",
          "keyPoints": [
            "Promise.all: Rejects immediately if ANY promise rejects (fail-fast)",
            "Promise.allSettled: Waits for all to complete regardless of rejection; returns status array",
            "Promise.race: Settles with the first settled promise (fulfilled or rejected)",
            "Promise.any: Settles with the first fulfilled promise; rejects only if all reject"
          ],
          "trap": "Using Promise.all for independent analytics/logging calls that shouldn't break the main flow."
        },
        {
          "type": "Behavioral",
          "question": "How do you prioritize technical debt against product feature deadlines?",
          "keyPoints": [
            "Quantify tech debt in business terms: crash rate, release velocity, user retention drop",
            "Allocate a dedicated percentage (e.g. 15-20%) of each sprint for stability and refactoring",
            "Collaborate with PMs by presenting debt as risk mitigation rather than aesthetic purity"
          ],
          "trap": "Refactoring code arbitrarily without measurable stability or performance metrics."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Multi-Step Checkout / Profile Wizard",
      "task": "Multi-step form with input focus advancement using useRef, validation states, and a persistent draft in AsyncStorage.",
      "keySkills": [
        "useRef focus chain",
        "KeyboardAvoidingView",
        "Form validation",
        "AsyncStorage"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 3 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act III: The 2017 Transformer Revolution (Attention Is All You Need)"
  },
  {
    "day": 4,
    "date": "2026-12-03",
    "formattedDate": "Thu, Dec 03",
    "week": 1,
    "title": "Day 4: Rate Limiting (Debounce/Throttle) & String Algorithms",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "Debounce vs Throttle with immediate/leading execution flags",
      "drills": [
        "Implement throttle(fn, limit) from scratch",
        "Valid Palindrome (LeetCode #125)",
        "Longest Palindromic Substring (LeetCode #5)"
      ],
      "links": [
        {
          "label": "Valid Palindrome",
          "url": "https://leetcode.com/problems/valid-palindrome/"
        },
        {
          "label": "Longest Palindromic Substring",
          "url": "https://leetcode.com/problems/longest-palindromic-substring/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you manage mobile push notifications (FCM/APNs) and Universal Deep Linking (App Links)?",
          "keyPoints": [
            "Tokens: Register device token on app launch and sync to user document in Firestore/database",
            "Background vs Foreground: Handle foreground alerts via NotificationHandler; background taps via Linking listeners",
            "Deep Linking: Configure assetlinks.json (Android) and apple-app-site-association (iOS) for seamless routing"
          ],
          "trap": "Forgetting that cold-start deep linking (opening closed app from URL) behaves differently from background resume."
        },
        {
          "type": "JavaScript",
          "question": "Explain Debounce vs. Throttle. Where would you use each in a React Native app?",
          "keyPoints": [
            "Debounce: Delays execution until X milliseconds have passed since the LAST invocation (e.g. search input, auto-save)",
            "Throttle: Guarantees execution at most once every X milliseconds (e.g. scroll events, rapid spin button taps)",
            "Implementation requires managing timer IDs with clearTimeout / timestamp delta"
          ],
          "trap": "Debouncing high-frequency animations or throttling search input queries."
        },
        {
          "type": "Behavioral",
          "question": "Why should we hire you over a candidate who has worked exclusively in 100-person enterprise teams?",
          "keyPoints": [
            "Extreme ownership: You have managed the entire lifecycle from zero to 240K+ users and store submission",
            "Resourcefulness: You debug native Gradle, CocoaPods, and store rejections without waiting for DevOps",
            "High velocity: You ship production features in days without getting bogged down in corporate bureaucracy"
          ],
          "trap": "Criticizing enterprise engineers instead of highlighting your self-starting shipping speed."
        }
      ]
    },
    "afternoonRN": {
      "topic": "OTP Verification & Auto-Focus PIN Input",
      "task": "Build a 6-digit OTP verification screen with clipboard paste auto-fill and auto-focus advancement across inputs.",
      "keySkills": [
        "useRef arrays",
        "Clipboard API",
        "Key events",
        "Clean UI layout"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 4 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act IV: The Rise of Generative Pre-trained Transformers (GPT-1 to GPT-4)"
  },
  {
    "day": 5,
    "date": "2026-12-04",
    "formattedDate": "Fri, Dec 04",
    "week": 1,
    "title": "Day 5: HashMaps, Frequency Counters & Subarrays",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "HashMaps, Sets, Frequency Counting & Two-Sum Extensions",
      "drills": [
        "Group Anagrams (LeetCode #49)",
        "Top K Frequent Elements (LeetCode #347)",
        "Maximum Subarray - Kadane's Algorithm (LeetCode #53)"
      ],
      "links": [
        {
          "label": "Group Anagrams",
          "url": "https://leetcode.com/problems/group-anagrams/"
        },
        {
          "label": "Top K Frequent",
          "url": "https://leetcode.com/problems/top-k-frequent-elements/"
        },
        {
          "label": "Maximum Subarray",
          "url": "https://leetcode.com/problems/maximum-subarray/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you ensure smooth 60fps animations in React Native? What causes the UI thread to drop frames?",
          "keyPoints": [
            "React Native runs on two main threads: JavaScript thread and Native UI main thread",
            "Animated API: useNativeDriver: true offloads transform/opacity calculations to native thread",
            "Reanimated: Uses worklets running on a dedicated UI thread, bypassing JS bridge latency",
            "Heavy JS computations (data sorting, JSON parsing) freeze the JS thread and delay touch feedback"
          ],
          "trap": "Animating layout properties like width, height, or top with standard Animated without native driver."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between == and ===, and how does JavaScript Type Coercion work under the hood?",
          "keyPoints": [
            "=== checks strict equality (type and value) without coercion",
            "== applies Abstract Equality Comparison algorithm (coerces strings/booleans to numbers)",
            "Falsy values: false, 0, -0, 0n, '', null, undefined, NaN",
            "null == undefined is true, but null === undefined is false"
          ],
          "trap": "Writing == in production code without understanding the implicit coercion tables."
        },
        {
          "type": "Behavioral",
          "question": "Tell me about a time you had a technical disagreement with a colleague or founder.",
          "keyPoints": [
            "Describe the situation with mutual respect",
            "Focus on data and user experience rather than ego (e.g. A/B testing ad placement vs retention)",
            "Demonstrate 'Disagree and Commit' once a final decision was reached"
          ],
          "trap": "Claiming you never have disagreements or insisting you were 100% right and others were incompetent."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Custom Swipeable List Item (Swipe to Delete / Archive)",
      "task": "Build a dismissible list item with swipe-to-delete animation, tactile haptics, and undo snackbar toast.",
      "keySkills": [
        "PanResponder / Gesture Handler",
        "Animated API",
        "Haptics",
        "LayoutAnimation"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 5 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act V: Under the Hood of a Modern LLM (Embeddings, Tokens & Forward Pass)"
  },
  {
    "day": 6,
    "date": "2026-12-05",
    "formattedDate": "Sat, Dec 05",
    "week": 1,
    "title": "Day 6: Prototypes, 'this', and Stacks",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "JavaScript Prototype Chain, call/apply/bind, and Stacks",
      "drills": [
        "Implement Function.prototype.bind() from scratch",
        "Valid Parentheses (LeetCode #20)",
        "Min Stack (LeetCode #155)"
      ],
      "links": [
        {
          "label": "Valid Parentheses",
          "url": "https://leetcode.com/problems/valid-parentheses/"
        },
        {
          "label": "Min Stack",
          "url": "https://leetcode.com/problems/min-stack/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Custom Bottom Sheet Modal from Scratch",
      "task": "Build a multi-snap bottom sheet with drag-down dismissal, backdrop blur, and smooth spring physics.",
      "keySkills": [
        "PanResponder",
        "Spring physics",
        "Modal portals",
        "SafeAreaView"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 6 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act VI: The Modern Frontier (Reasoning Models, o1, DeepSeek-R1 & Edge AI)"
  },
  {
    "day": 7,
    "date": "2026-12-06",
    "formattedDate": "Sun, Dec 06",
    "week": 1,
    "title": "Day 7: Week 1 Review, Timed Coding & Pipeline Audit",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "Timed Mock: 3 Problems in 60 Minutes",
      "drills": [
        "Two Sum (#1) + Valid Parentheses (#20) + Stock (#121) timed without looking at notes",
        "Review any problem where you struggled during the week"
      ],
      "links": [
        {
          "label": "LeetCode Dashboard",
          "url": "https://leetcode.com/problemset/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Timed Machine Coding Drill (90 min)",
      "task": "Build a complete mini Crypto/Stock Tracker screen from scratch: live search, price list, pull-to-refresh, favorite toggle.",
      "keySkills": [
        "End-to-end screen speed",
        "Error boundaries",
        "TypeScript interfaces"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 7 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act VII: The Era of Autonomous Agents & Systems (MCP, Tool Use)"
  },
  {
    "day": 8,
    "date": "2026-12-07",
    "formattedDate": "Mon, Dec 07",
    "week": 2,
    "title": "Day 8: Linked Lists & Fast/Slow Pointers",
    "phase": "Foundation & Pipeline Launch",
    "morningDSA": {
      "topic": "Linked List operations and cycle detection",
      "drills": [
        "Reverse Linked List (LeetCode #206)",
        "Linked List Cycle (LeetCode #141)",
        "Merge Two Sorted Lists (LeetCode #21)"
      ],
      "links": [
        {
          "label": "Reverse Linked List",
          "url": "https://leetcode.com/problems/reverse-linked-list/"
        },
        {
          "label": "Cycle Detection",
          "url": "https://leetcode.com/problems/linked-list-cycle/"
        },
        {
          "label": "Merge Sorted Lists",
          "url": "https://leetcode.com/problems/merge-two-sorted-lists/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "React Native New Architecture: JSI vs Bridge",
      "task": "Deep dive study + build a side-by-side benchmark test demonstrating synchronous JSI execution vs asynchronous bridge overhead.",
      "keySkills": [
        "JSI",
        "Fabric",
        "TurboModules",
        "Hermes Profiler"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 8 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Act VIII: The Landscape of Tomorrow & How to Leverage AI in Every Field"
  },
  {
    "day": 9,
    "date": "2026-12-08",
    "formattedDate": "Tue, Dec 08",
    "week": 2,
    "title": "Day 9: React Internals: Fiber, Reconciliation & State Batches",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "React 19 Fiber architecture, synthetic events, and render batching",
      "drills": [
        "Implement a custom useState and useEffect simulator in plain JS",
        "Evaluate re-render pitfalls with object/array dependencies"
      ],
      "links": [
        {
          "label": "React Fiber Architecture",
          "url": "https://github.com/acdlite/react-fiber-architecture"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Offline Cache Management & Cache-First Feed",
      "task": "Build an offline-first article feed that displays cached articles instantly and updates in the background upon network availability.",
      "keySkills": [
        "TanStack Query",
        "AsyncStorage",
        "NetInfo",
        "Optimistic updates"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 9 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Act III (Transformers) with focus on Queries, Keys, and Values"
  },
  {
    "day": 10,
    "date": "2026-12-09",
    "formattedDate": "Wed, Dec 09",
    "week": 2,
    "title": "Day 10: Fast Monotonic Stacks & Queues",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "Monotonic stacks and queue patterns",
      "drills": [
        "Daily Temperatures (LeetCode #739)",
        "Implement Queue using Stacks (LeetCode #232)"
      ],
      "links": [
        {
          "label": "Daily Temperatures",
          "url": "https://leetcode.com/problems/daily-temperatures/"
        },
        {
          "label": "Queue using Stacks",
          "url": "https://leetcode.com/problems/implement-queue-using-stacks/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Physics Deceleration Wheel (Math & SVG)",
      "task": "Build a standalone vector SVG circle with dynamic sectors and exponential easing physics (Easing.out(Easing.exp)).",
      "keySkills": [
        "react-native-svg",
        "Polar to cartesian coordinates",
        "Easing math"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 10 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Act IV (RLHF and Aligning Models)"
  },
  {
    "day": 11,
    "date": "2026-12-10",
    "formattedDate": "Thu, Dec 10",
    "week": 2,
    "title": "Day 11: Binary Search Essentials",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "Binary Search boundary conditions and log(n) searching",
      "drills": [
        "Binary Search (LeetCode #704)",
        "Search a 2D Matrix (LeetCode #74)",
        "Find Minimum in Rotated Sorted Array (LeetCode #153)"
      ],
      "links": [
        {
          "label": "Binary Search",
          "url": "https://leetcode.com/problems/binary-search/"
        },
        {
          "label": "2D Matrix",
          "url": "https://leetcode.com/problems/search-a-2d-matrix/"
        },
        {
          "label": "Find Min Rotated",
          "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Push Notifications (FCM) & Deep Link Routing",
      "task": "Set up Expo Notifications and Expo Linking handling universal URL schemes and background notification taps.",
      "keySkills": [
        "FCM",
        "Expo Linking",
        "Deep links",
        "App state"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 11 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Act V (Tokenization & Temperature)"
  },
  {
    "day": 12,
    "date": "2026-12-11",
    "formattedDate": "Fri, Dec 11",
    "week": 2,
    "title": "Day 12: Trees: Traversals, Depths & Inversions",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "Binary Tree DFS (Pre, In, Post-order) and BFS",
      "drills": [
        "Invert Binary Tree (LeetCode #226)",
        "Maximum Depth of Binary Tree (LeetCode #104)",
        "Same Tree (LeetCode #100)"
      ],
      "links": [
        {
          "label": "Invert Binary Tree",
          "url": "https://leetcode.com/problems/invert-binary-tree/"
        },
        {
          "label": "Max Depth",
          "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
        },
        {
          "label": "Same Tree",
          "url": "https://leetcode.com/problems/same-tree/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Dynamic Quiz Engine with Structured LLM Schemas",
      "task": "Build a dynamic quiz countdown screen that fetches questions from an API with strict schema validation and error fallbacks.",
      "keySkills": [
        "Zod / JSON schema",
        "Countdown timer state machine",
        "Lottie animations"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 12 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Act VI (Test-time compute & Chain of Thought)"
  },
  {
    "day": 13,
    "date": "2026-12-12",
    "formattedDate": "Sat, Dec 12",
    "week": 2,
    "title": "Day 13: Trees: Level Order Traversal & Subtrees",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "BFS Queue-based level traversal and subtree comparisons",
      "drills": [
        "Binary Tree Level Order Traversal (LeetCode #102)",
        "Subtree of Another Tree (LeetCode #572)",
        "Lowest Common Ancestor of a BST (LeetCode #235)"
      ],
      "links": [
        {
          "label": "Level Order Traversal",
          "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/"
        },
        {
          "label": "Subtree of Another Tree",
          "url": "https://leetcode.com/problems/subtree-of-another-tree/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Custom Audio & Haptic Feedback Engine",
      "task": "Build an interactive tactile slider/toggle component triggering distinct physical haptic patterns and sounds on state changes.",
      "keySkills": [
        "expo-haptics",
        "expo-audio",
        "Audio latency",
        "Physical UX"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 13 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Act VII (Autonomous Agents & MCP)"
  },
  {
    "day": 14,
    "date": "2026-12-13",
    "formattedDate": "Sun, Dec 13",
    "week": 2,
    "title": "Day 14: Week 2 Review & Timed Coding Challenge",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "Midway DSA Assessment (3 Random Problems Timed)",
      "drills": [
        "Solve 1 Array, 1 Stack, and 1 Tree problem in 75 minutes without assistance",
        "Log errors in your personal mistake ledger"
      ],
      "links": [
        {
          "label": "LeetCode Blind 75",
          "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Full App Screen Speed Run (90 min)",
      "task": "Build an e-commerce Product Details Page: image carousel, variant selector chips, accordion details, add-to-cart bottom bar.",
      "keySkills": [
        "Carousel layouts",
        "Scrollview coordinate math",
        "Elevations & shadows"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 14 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Re-read Epilogue: The Builder's Mindset"
  },
  {
    "day": 15,
    "date": "2026-12-14",
    "formattedDate": "Mon, Dec 14",
    "week": 3,
    "title": "Day 15: Recursion, Backtracking & Object Flattening",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "Recursive call stack and object exploration",
      "drills": [
        "Implement deepClone(obj) and flattenObject(obj) handling circular references",
        "Subsets (LeetCode #78)",
        "Permutations (LeetCode #46)"
      ],
      "links": [
        {
          "label": "Subsets",
          "url": "https://leetcode.com/problems/subsets/"
        },
        {
          "label": "Permutations",
          "url": "https://leetcode.com/problems/permutations/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Mobile System Design 1: Real-Time Chat & Multiplayer",
      "task": "Architect an offline-first messaging client: WebSocket/Firestore sync, message queue, read receipts, optimistic delivery, media caching.",
      "keySkills": [
        "Sync reconciliation",
        "Message queues",
        "Memory management"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 15 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Study: On-Device LLMs vs Cloud API trade-offs for consumer apps"
  },
  {
    "day": 16,
    "date": "2026-12-15",
    "formattedDate": "Tue, Dec 15",
    "week": 3,
    "title": "Day 16: Dynamic Programming: 1D Memoization",
    "phase": "Core Architecture & Data Structures",
    "morningDSA": {
      "topic": "1D Dynamic Programming: Recursion to Memoization to Tabulation",
      "drills": [
        "Climbing Stairs (LeetCode #70)",
        "House Robber (LeetCode #198)",
        "Coin Change (LeetCode #322)"
      ],
      "links": [
        {
          "label": "Climbing Stairs",
          "url": "https://leetcode.com/problems/climbing-stairs/"
        },
        {
          "label": "House Robber",
          "url": "https://leetcode.com/problems/house-robber/"
        },
        {
          "label": "Coin Change",
          "url": "https://leetcode.com/problems/coin-change/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Mobile System Design 2: Offline-First Architecture & Sync",
      "task": "Design an offline-first mobile architecture for an expense tracker or field inspection app: local storage, delta sync, conflict resolution.",
      "keySkills": [
        "Last-write-wins vs CRDTs",
        "SQLite/WatermelonDB",
        "Background sync workers"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 16 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Study: Token economy, context window management, and KV caching"
  },
  {
    "day": 17,
    "date": "2026-12-16",
    "formattedDate": "Wed, Dec 16",
    "week": 3,
    "title": "Day 17: Graph Fundamentals (BFS / DFS)",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Adjacency lists, visited sets, and graph traversal",
      "drills": [
        "Number of Islands (LeetCode #200)",
        "Clone Graph (LeetCode #133)"
      ],
      "links": [
        {
          "label": "Number of Islands",
          "url": "https://leetcode.com/problems/number-of-islands/"
        },
        {
          "label": "Clone Graph",
          "url": "https://leetcode.com/problems/clone-graph/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Mobile System Design 3: App Performance & Startup Time",
      "task": "Analyze and document cold start optimization: Hermes bytecode pre-compilation, bundle splitting, lazy module loading, image pre-fetching.",
      "keySkills": [
        "TTI (Time to Interactive)",
        "Systrace / Flipper",
        "Hermes profiler",
        "Bundle analyzer"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 17 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Study: Multimodal AI architecture (Vision transformers + LLMs)"
  },
  {
    "day": 18,
    "date": "2026-12-17",
    "formattedDate": "Thu, Dec 17",
    "week": 3,
    "title": "Day 18: Tries & Prefix Search",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Trie data structure for auto-complete and prefix lookups",
      "drills": [
        "Implement Trie (Prefix Tree) (LeetCode #208)",
        "Design Add and Search Words Data Structure (LeetCode #211)"
      ],
      "links": [
        {
          "label": "Implement Trie",
          "url": "https://leetcode.com/problems/implement-trie-prefix-tree/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Security, Keychain & Biometric Authentication",
      "task": "Implement secure auth storage via react-native-keychain, biometric unlock (FaceID/Fingerprint), and JWT auto-refresh rotation interceptors.",
      "keySkills": [
        "Keychain/Keystore",
        "LocalAuthentication",
        "Axios interceptors",
        "JWT refresh flow"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 18 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Study: Synthetic data generation and RLVR"
  },
  {
    "day": 19,
    "date": "2026-12-18",
    "formattedDate": "Fri, Dec 18",
    "week": 3,
    "title": "Day 19: Intervals & Sorting Algorithms",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Interval overlapping, merge intervals, and sorting logic",
      "drills": [
        "Merge Intervals (LeetCode #56)",
        "Non-overlapping Intervals (LeetCode #435)",
        "Insert Interval (LeetCode #57)"
      ],
      "links": [
        {
          "label": "Merge Intervals",
          "url": "https://leetcode.com/problems/merge-intervals/"
        },
        {
          "label": "Non-overlapping",
          "url": "https://leetcode.com/problems/non-overlapping-intervals/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "CI/CD Automation & Store Distribution Pipelines",
      "task": "Document your EAS build pipeline, GitHub Actions workflow, Google Play Developer API promotion scripts, and TestFlight release cadence.",
      "keySkills": [
        "Expo EAS",
        "Fastlane",
        "Play Console track automation",
        "Semantic versioning"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 19 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Study: Agentic coding architectures (Antigravity, Cursor, Devin)"
  },
  {
    "day": 20,
    "date": "2026-12-19",
    "formattedDate": "Sat, Dec 19",
    "week": 3,
    "title": "Day 20: Heap / Priority Queue Basics",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Min Heap and Max Heap concepts for Top-K queries",
      "drills": [
        "Kth Largest Element in an Array (LeetCode #215)",
        "Find Median from Data Stream (LeetCode #295) (Concept Review)"
      ],
      "links": [
        {
          "label": "Kth Largest",
          "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Native Modules Bridge (Java/Kotlin & Swift)",
      "task": "Review how to write a custom TurboModule in Kotlin for Android and Swift for iOS, registering it with Codegen specs.",
      "keySkills": [
        "Codegen specs",
        "TurboModuleRegistry",
        "Platform specific native code"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 20 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review: What is AGI and what are current compute bottlenecks?"
  },
  {
    "day": 21,
    "date": "2026-12-20",
    "formattedDate": "Sun, Dec 20",
    "week": 3,
    "title": "Day 21: Week 3 Mock Loop & Pipeline Push",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Full 2-Hour Live Coding Simulation",
      "drills": [
        "Solve 2 medium problems without looking at syntax reference",
        "Explain time and space complexity (O(N), O(1)) out loud as you type"
      ],
      "links": [
        {
          "label": "Interview Simulation",
          "url": "https://leetcode.com/assessment/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "System Design Whiteboard Mock",
      "task": "Whiteboard the entire architecture of an Instagram/TikTok feed on an A4 sheet: network caching, video pre-buffering, memory limits.",
      "keySkills": [
        "System design communication",
        "Trade-off analysis",
        "Bottleneck identification"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 21 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review Chapter: The Era of Autonomous Agents"
  },
  {
    "day": 22,
    "date": "2026-12-21",
    "formattedDate": "Mon, Dec 21",
    "week": 4,
    "title": "Day 22: Live Round Polish: JavaScript Quirks & Edge Cases",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Rapid-fire JS interview questions: Event delegation, coercion, Map vs WeakMap, garbage collection",
      "drills": [
        "Review top 30 JS tricky interview snippets",
        "Implement EventEmitter from scratch"
      ],
      "links": [
        {
          "label": "JavaScript Questions",
          "url": "https://github.com/lydiahallie/javascript-questions"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Live Coding Under Time Pressure",
      "task": "Build a responsive Audio Player component with scrub bar, play/pause state, and track metadata in 45 minutes.",
      "keySkills": [
        "Audio state",
        "Slider scrubbing",
        "Clean UI"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 22 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review: How to use AI in business and startup growth"
  },
  {
    "day": 23,
    "date": "2026-12-22",
    "formattedDate": "Tue, Dec 22",
    "week": 4,
    "title": "Day 23: Behavioral Mastery & Architecture Defense",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "Review personal mistake ledger across all 35 LeetCode problems",
      "drills": [
        "Re-solve any 3 problems you previously struggled with from scratch"
      ],
      "links": [
        {
          "label": "LeetCode Blind 75",
          "url": "https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Production Failure Scenarios & Post-Mortems",
      "task": "Write down 3 detailed production post-mortems from your past apps: Root Cause, Immediate Mitigation, Long-Term Prevention.",
      "keySkills": [
        "Sentry telemetry",
        "Crashlytics",
        "Post-mortem communication"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 23 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review: Ethical implications and alignment in frontier AI"
  },
  {
    "day": 24,
    "date": "2026-12-23",
    "formattedDate": "Wed, Dec 23",
    "week": 4,
    "title": "Day 24: Live Screenings & Fast Component Assembly",
    "phase": "System Design & Live Interviews",
    "morningDSA": {
      "topic": "String and Array speed drills (under 15 mins per problem)",
      "drills": [
        "Two Sum, Valid Anagram, Longest Substring, Reverse Linked List speed run"
      ],
      "links": [
        {
          "label": "LeetCode Top Interview Questions",
          "url": "https://leetcode.com/problemset/all/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Production App Architecture Walkthrough",
      "task": "Practice walking through the codebase of Question Games or Spinny line-by-line via screen share as if presenting to a VP of Engineering.",
      "keySkills": [
        "Code walkthrough clarity",
        "Design pattern rationale",
        "Technical depth"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 24 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review: The future of mobile apps in an agentic world"
  },
  {
    "day": 25,
    "date": "2026-12-24",
    "formattedDate": "Thu, Dec 24",
    "week": 4,
    "title": "Day 25: Salary Negotiation & Offer Evaluation",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Async concurrency and event loop deep questions",
      "drills": [
        "Implement async task queue with concurrency limit pLimit(concurrency)"
      ],
      "links": [
        {
          "label": "p-limit on GitHub",
          "url": "https://github.com/sindresorhus/p-limit"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Take-Home Assignment Best Practices",
      "task": "Review standards for take-home tests: Clean README, setup instructions, architectural decisions log, unit test coverage with Jest.",
      "keySkills": [
        "Jest unit tests",
        "README documentation",
        "Code polish"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 25 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Review: AI and the future of human work"
  },
  {
    "day": 26,
    "date": "2026-12-25",
    "formattedDate": "Fri, Dec 25",
    "week": 4,
    "title": "Day 26: High-Frequency Practice & Polish",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Top 10 most common Indian tech startup screening problems review",
      "drills": [
        "Two Sum, Group Anagrams, Valid Parentheses, Max Subarray, Merge Intervals"
      ],
      "links": [
        {
          "label": "Top 100 Liked Questions",
          "url": "https://leetcode.com/problemset/all/?listId=79h8rn6"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Live Mock Machine Coding with a Friend or Self-Recording",
      "task": "Record yourself building a complete functional Todo App with priority tags, search filter, and persistent storage in 45 minutes.",
      "keySkills": [
        "Live communication while coding",
        "Time management",
        "Defensive coding"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 26 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Reflect on how much you have learned over the last 26 days"
  },
  {
    "day": 27,
    "date": "2026-12-26",
    "formattedDate": "Sat, Dec 26",
    "week": 4,
    "title": "Day 27: Final Interview Rounds & Offer Closing",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Light problem solving & confidence building",
      "drills": [
        "Pick 2 favorite problems and solve them cleanly with optimal space/time"
      ],
      "links": [
        {
          "label": "LeetCode Dashboard",
          "url": "https://leetcode.com/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Company Deep Dives",
      "task": "Research the exact tech stack, mobile app, and recent product launches of companies you have upcoming interviews with.",
      "keySkills": [
        "Company research",
        "Asking great questions to hiring managers"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 27 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Relaxation and mental reset"
  },
  {
    "day": 28,
    "date": "2026-12-27",
    "formattedDate": "Sun, Dec 27",
    "week": 4,
    "title": "Day 28: Closing the Deal & Contract Review",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Rapid mental walk-through of all data structures and their trade-offs",
      "drills": [
        "Array vs LinkedList, HashMap vs BST, Stack vs Queue"
      ],
      "links": [
        {
          "label": "Big-O Cheat Sheet",
          "url": "https://www.bigocheatsheet.com/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "How do you diagnose and fix a memory leak in a React Native app?",
          "keyPoints": [
            "Use Android Studio Memory Profiler / Xcode Instruments Allocations instrument",
            "Look for uncleaned subscription listeners, detached view hierarchies, or circular timers in useEffect",
            "Clean up image caches and avoid retaining giant arrays in module-level global variables"
          ],
          "trap": "Blaming React Native garbage collection when your code forgot to unsubscribe from an event listener."
        },
        {
          "type": "JavaScript",
          "question": "Explain Prototypal Inheritance in JavaScript. How does the prototype chain lookup work?",
          "keyPoints": [
            "Every JS object has an internal [[Prototype]] link (__proto__)",
            "When accessing a property, the runtime checks the instance first, then follows __proto__ up to Object.prototype",
            "Class syntax is syntactic sugar over constructor functions and prototype delegations"
          ],
          "trap": "Thinking JavaScript has classical OOP classes like Java or C++ under the hood."
        },
        {
          "type": "Behavioral",
          "question": "Describe a project where you had to learn a technology very quickly to ship.",
          "keyPoints": [
            "Mention stepping into the React Native New Architecture or Groq/Gemini LLM APIs",
            "Outline your learning strategy: official docs, minimal reproduction sandbox, testing edge cases",
            "Emphasize shipping a working feature to users on deadline"
          ],
          "trap": "Claiming you learned everything in 2 hours without mentioning real trade-offs or initial friction."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Final Tech Assessment Review",
      "task": "Review and polish any pending take-home tests or technical submissions.",
      "keySkills": [
        "Git commits quality",
        "Clean code",
        "Production readiness"
      ]
    },
    "outbound": {
      "appsGoal": 15,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 28 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Reading for pleasure"
  },
  {
    "day": 29,
    "date": "2026-12-28",
    "formattedDate": "Mon, Dec 28",
    "week": 5,
    "title": "Day 29: Offer Evaluation & Decision Matrix",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Maintenance mode: Solve 1 problem to keep the mind sharp",
      "drills": [
        "1 Medium problem of choice"
      ],
      "links": [
        {
          "label": "LeetCode",
          "url": "https://leetcode.com/"
        }
      ]
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What are TurboModules, and how do you write a Codegen TypeScript spec for one?",
          "keyPoints": [
            "TurboModules are native modules loaded lazily on demand via JSI instead of eager startup loading",
            "Define a TypeScript or Flow interface extending TurboModule (e.g. Spec)",
            "Codegen automatically generates the C++ boilerplate, header files, and JSI wrappers at build time"
          ],
          "trap": "Writing legacy NativeModules with RCT_EXPORT_MODULE without understanding Codegen typing."
        },
        {
          "type": "JavaScript",
          "question": "Explain how async/await works under the hood using Generators and Promises.",
          "keyPoints": [
            "async/await is syntactic sugar over generator functions (* and yield) driven by a promise runner",
            "When await promise is encountered, the generator yields execution back to the caller until the promise resolves",
            "Clean try/catch replaces nested .catch() chains"
          ],
          "trap": "Thinking async functions run on a separate background thread in JavaScript."
        },
        {
          "type": "Behavioral",
          "question": "How do you stay updated with rapid changes in the mobile and AI ecosystem?",
          "keyPoints": [
            "Following core release notes: React Native monthly releases, Expo changelogs, Meta/OpenAI research",
            "Building hands-on proof-of-concepts rather than just reading articles",
            "Writing technical post-mortems in studio journal or creating engineering content"
          ],
          "trap": "Saying 'I watch TikTok/Twitter tutorials' without mentioning official docs or actual implementation."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Transition Planning",
      "task": "Plan your day-1 onboarding strategy for your new engineering role.",
      "keySkills": [
        "Codebase assimilation",
        "First 30-day impact"
      ]
    },
    "outbound": {
      "appsGoal": 5,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 29 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "Celebrate your discipline and progress"
  },
  {
    "day": 30,
    "date": "2026-12-29",
    "formattedDate": "Tue, Dec 29",
    "week": 5,
    "title": "Day 30: Day 30: Goal Achieved & Next Chapter",
    "phase": "Offer Conversion & Closing",
    "morningDSA": {
      "topic": "Reflection & Celebration",
      "drills": [
        "Review the 30-day journey from Day 1 to Day 30"
      ],
      "links": []
    },
    "interviewPractice": {
      "slot": "11:30 AM \u2013 12:30 PM (1.0 hr)",
      "goal": "Rehearse answers aloud. Focus on technical precision and zero buzzwords.",
      "questions": [
        {
          "type": "React Native",
          "question": "What is the difference between Hermes engine and standard JavaScriptCore/V8 in React Native?",
          "keyPoints": [
            "Hermes compiles JS to bytecode ahead-of-time (AOT) during the app build step, not at runtime",
            "Slashes Time-to-Interactive (TTI) because the device doesn't parse raw JS text on startup",
            "Optimized generational garbage collector tailored for mobile memory limits"
          ],
          "trap": "Thinking Hermes makes math run 10x faster; its primary win is startup memory and launch time."
        },
        {
          "type": "JavaScript",
          "question": "What is the difference between shallow copy and deep copy, and why does structuredClone matter?",
          "keyPoints": [
            "Shallow copy (Object.assign, spread ...) only copies the top-level references",
            "Nested objects still point to the same memory addresses",
            "structuredClone() handles circular references, Dates, RegExps, and Sets natively without JSON.parse hack"
          ],
          "trap": "Relying on JSON.parse(JSON.stringify(obj)) which drops functions, Dates, Maps, and undefined."
        },
        {
          "type": "Behavioral",
          "question": "How do you handle receiving critical code review feedback on your architecture?",
          "keyPoints": [
            "Separate ego from code quality; code reviews protect the product and the user",
            "Ask clarifying questions to understand edge cases the reviewer spotted",
            "Adopt team style guidelines consistently to avoid bikeshedding"
          ],
          "trap": "Getting defensive or arguing about syntax preferences without technical justification."
        }
      ]
    },
    "afternoonRN": {
      "topic": "Engineering Setup",
      "task": "Configure your development environment for your new role.",
      "keySkills": [
        "Git workflows",
        "SSH keys",
        "Productivity tooling"
      ]
    },
    "outbound": {
      "appsGoal": 5,
      "dmsGoal": 5,
      "platforms": [
        "Wellfound",
        "Cutshort",
        "Instahyre",
        "LinkedIn"
      ]
    },
    "verbalPitch": "Day 30 Pitch: Speak your 60-second sabbatical & store scale story out loud 2x.",
    "bedtimeAI": "You are now a seasoned, resilient engineer ready to ship."
  }
];
