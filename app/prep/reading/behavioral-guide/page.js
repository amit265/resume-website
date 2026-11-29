"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserCheck,
  MessageSquare,
  ShieldAlert,
  Award,
  TrendingUp,
  DollarSign,
  Copy,
  Check,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Terminal,
  Layers,
  HeartHandshake,
  Briefcase,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Zap,
  Target,
  FileText,
  Star,
  Users,
  Compass,
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export default function BehavioralGuidePage() {
  const [copiedId, setCopiedId] = useState(null);
  const [pitchVariant, setPitchVariant] = useState("60s");
  const [sabbaticalPersona, setSabbaticalPersona] = useState("hr");
  const [expandedStory, setExpandedStory] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(0);
  const [activeNegotiationTab, setActiveNegotiationTab] = useState("availability");

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const ELEVATOR_PITCHES = {
    "30s": {
      title: "30-Second Rapid Recruiter Version",
      duration: "30 Seconds (~75 Words)",
      bestFor: "Initial recruiter screeners, agency headhunters, and quick phone intros.",
      script:
        "I am a mobile engineer with production experience spanning native Android and cross-platform React Native. Earlier in my career, I independently engineered native Android applications to over 240,000 organic users and 54 million tracked engagement events. Most recently at Destya Studio, I have architected and published 5+ production React Native apps across Google Play and Apple App Store, implementing real-time Firestore synchronization and Groq AI workflows. I have zero notice period and can hit the ground running on Monday.",
      pacing: "Crisp, punchy, confident. Deliver at 130 words per minute without rushing.",
      cues: [
        { label: "Hook", text: "Hit the 240K users and 54M events clearly without hesitation." },
        { label: "Proof", text: "Highlight 5+ shipped apps on Google Play and Apple App Store." },
        { label: "Closer", text: "Drop 'zero notice period' to trigger immediate recruiter urgency." },
      ],
    },
    "60s": {
      title: "60-Second Core Elevator Pitch (The Gold Standard)",
      duration: "60 Seconds (~155 Words)",
      bestFor: "The primary 'Tell Me About Yourself' in hiring manager and team interviews.",
      script:
        "I am a mobile engineer specializing in high-performance React Native and native Android systems. [Pause 1s]\n\nBetween 2018 and 2021, I independently built native Android products from scratch, scaling them to more than 240,000 organic users and 54 million telemetry events. I handled everything: architecture, SQLite performance tuning, and monetization. [Pause 1s]\n\nIn 2022, I took a deliberate, high-intensity sabbatical to challenge myself in the premier Bihar Public Service Commission Civil Services examinations. I qualified for the Mains examination in three consecutive attempts, which instilled exceptional analytical discipline, long-horizon focus, and poise under high-stakes pressure. Throughout that period, I maintained my technical edge by mastering modern TypeScript, JSI, and React Native New Architecture internals. [Pause 1s]\n\nReturning to full-time product development at Destya Studio, I architected and shipped 5+ cross-platform apps across Google Play and the Apple App Store, integrating on-device AI, offline caching, and automated CI/CD pipelines. Today, I am ready to bring this ownership mindset and fast delivery speed to your engineering team with immediate availability.",
      pacing: "Measured and calm. Pause intentionally between the three acts: Scale, Sabbatical Rigor, Modern Execution.",
      cues: [
        { label: "Pacing", text: "Take a full 1-second breath between each milestone to convey composure." },
        { label: "Inflection", text: "Lower pitch at sentence endings; avoid question-like uptalk." },
        { label: "Posture", text: "Open chest, steady eye contact, hands visible and relaxed." },
      ],
    },
    "90s": {
      title: "90-Second Deep Technical Version",
      duration: "90 Seconds (~230 Words)",
      bestFor: "Engineering Managers, Technical Directors, and Principal Mobile Architects.",
      script:
        "I am a mobile systems engineer with roots in native Android and deep expertise in modern React Native 0.76+ architecture. [Pause 1s]\n\nMy foundation was built by architecting native Android apps in Java and Kotlin, where I scaled self-built apps to 240,000+ organic users and 54 million analytics events. That taught me what happens to mobile runtimes at scale: garbage collection pauses, SQLite lock contention, and background battery constraints. [Pause 1s]\n\nBetween 2022 and 2024, I took an intentional sabbatical dedicated to the BPSC Civil Services examination, qualifying for the Mains exam three consecutive times. That journey gave me rigorous analytical thinking, system-level problem-solving, and emotional resilience under competitive pressure. Even while preparing, I kept my hands in code, studying the transition from the legacy React Native JSON bridge to C++ JSI host objects, Fabric shadow tree rendering, and TurboModules. [Pause 1s]\n\nLeveraging that foundation, I led mobile development at Destya Studio, shipping 5+ production React Native apps to Google Play and the App Store. I established complete CI/CD release automation with EAS and Fastlane, implemented real-time Firestore state synchronization, and integrated low-latency Groq AI inferences while holding crash-free session rates above 99.5%. [Pause 1s]\n\nI am looking to bring that full-lifecycle mobile engineering ownership to your team, and because I have zero notice period, I am prepared to begin shipping code immediately.",
      pacing: "Deliberate technical depth. Speak like an engineer who has debugged memory profilers.",
      cues: [
        { label: "Technical Cues", text: "Emphasize JSI, Fabric, TurboModules, and 99.5% crash-free rate." },
        { label: "Mindset", text: "Frame the solo experience as full-stack mobile systems ownership." },
        { label: "Impact", text: "Show how native background prevents costly bridge serialization blunders." },
      ],
    },
  };

  const SABBATICAL_SCRIPTS = {
    hr: {
      persona: "Perspective A: For HR & Talent Acquisition",
      summary: "Framing the sabbatical as an intentional pursuit of state-level excellence with extreme personal discipline, followed by an unmistakable, energetic return to software.",
      script:
        "In 2022, I made a deliberate decision to step away from commercial development to challenge myself at the highest level of state civil service: the Bihar Public Service Commission examinations. Qualifying for the Mains examination in three consecutive attempts placed me in the top percentile of analytical candidates, demanding 12-hour daily study schedules, deep stamina, and resilience under immense pressure. Software engineering has always been my true calling. Throughout that period, I maintained a daily coding routine, mastering TypeScript and modern mobile architectures. Returning to product engineering in 2024 and shipping 5+ production apps to the App Store and Google Play confirmed that building world-class software is where I create the highest leverage. I bring that same sustained discipline and work ethic to your engineering organization.",
      traps: [
        "Never apologize for the gap; describe it as an intentional, elite competitive endeavor.",
        "Do not leave any doubt about whether you will leave again for exams. State firmly that you are 100% committed to engineering.",
      ],
      strengths: [
        "Demonstrates top-tier self-motivation without managerial oversight.",
        "Highlights clean separation and definitive return to technology.",
      ],
    },
    em: {
      persona: "Perspective B: For Engineering Managers & Technical Leads",
      summary: "Framing the gap as algorithmic discipline, high-level system design study, and proactive transition into modern React Native New Architecture.",
      script:
        "I view my sabbatical between 2022 and 2024 as an intensive period of intellectual sharpening. Civil services Mains examinations demand multi-variable analytical synthesis, clear documentation, and stress-tested problem solving under strict time constraints. Technically, it allowed me to step back from sprint-ticket churn and deliberately upgrade my engineering stack. I studied the architectural shift from the old React Native bridge to JSI, C++ host objects, Fabric rendering pipelines, and TurboModules. That deep architectural groundwork is exactly why I was able to return to Destya Studio and immediately ship 5 production apps across iOS and Android with 99.5%+ crash-free metrics, custom native configuration plugins, and automated CI/CD. My technical skills didn't rust; they were systematically modernized.",
      traps: [
        "Avoid sounding theoretical; connect the study time directly to production code metrics.",
        "Emphasize that you didn't just read books, you built reference prototypes and tested JSI interfaces.",
      ],
      strengths: [
        "Shows deep architectural curiosity rather than passive resume downtime.",
        "Proves immediate ramp-up capability with 5 verified production releases.",
      ],
    },
    founder: {
      persona: "Perspective C: For Startup Founders & CTOs",
      summary: "Framing the sabbatical as raw grit, extreme ownership, and mental resilience that translates directly into high-output startup execution.",
      script:
        "Preparing for premier civil services examinations is an exercise in extreme resilience. When you compete at that level and qualify for Mains three consecutive times, you develop a mental baseline where high pressure, tight deadlines, and unexpected obstacles do not shake you. In startups, when a production incident hits on Friday night or a release pipeline breaks before a marketing launch, you need engineers who do not panic. That grit is the foundation of my engineering work. Combined with my track record of scaling apps to 240,000+ users and shipping 5 apps on both stores post-sabbatical, I execute with founder-level urgency and complete ownership.",
      traps: [
        "Avoid over-indexing on bureaucracy; focus on tenacity, resilience, and speed of execution.",
        "Tie resilience directly back to product velocity and production reliability.",
      ],
      strengths: [
        "Speaks the language of founders: speed, accountability, emotional stability.",
        "Contrasts sharply with corporate developers who require hand-holding.",
      ],
    },
  };

  const HARD_OBJECTIONS = [
    {
      q: "Will you leave our team to sit for civil services or government exams again?",
      short: "The Reassurance & Finality Script",
      a: "No, absolutely not. The sabbatical was a specific, finite chapter in my life that I undertook with complete dedication to see how far I could go. Achieving three consecutive Mains qualifications gave me closure and validated my capability. But shipping software and solving hard technical challenges is what genuinely energizes me. Over the past year at Destya Studio, shipping five production apps confirmed that software engineering is my lifelong career. I am looking for a multi-year home where I can grow into a Staff-level mobile engineer.",
      trap: "Do not say 'maybe in 5 years if something changes'. Give a definitive, unequivocal 'No' followed by positive career vision.",
    },
    {
      q: "Two years away from full-time employment is a long time. Did your coding skills rust?",
      short: "The Proof-in-Production Script",
      a: "That is a very fair question to ask. The best answer is verifiable production proof: since returning, I have single-handedly architected, built, and deployed 5+ production React Native apps live on both Google Play and the Apple App Store. These are not tutorial clones; they feature real-time Firestore synchronization, on-device AI integration via Groq APIs, and automated CI/CD pipelines via EAS and Fastlane, running at 99.5%+ crash-free sessions. An engineer with rusty skills cannot take apps from zero to App Store approval in weeks. My modern mobile toolkit is sharper today than it has ever been.",
      trap: "Do not get defensive. Validate their question first ('That is a fair question'), then pivot immediately to undeniable production results.",
    },
    {
      q: "Why didn't you stay in software during those two years instead of stepping away?",
      short: "The Singular Focus Script",
      a: "I believe in giving 100% focus to ambitious goals rather than half-measures. Trying to prepare for one of the most competitive examinations in the country while half-heartedly holding a commercial job would have compromised both. I committed fully, achieved three Mains qualifications, and when the chapter concluded, I brought that exact same 100% singular focus back to software engineering. That intensity is exactly how I shipped five apps in record time.",
      trap: "Do not claim you were working a secret full-time job. Be proud of total dedication to a monumental challenge.",
    },
  ];

  const STAR_STORIES = [
    {
      id: "scale",
      tag: "Scale & Traffic",
      title: "1. Scaling Native Android Apps to 240,000+ Organic Users",
      situation:
        "Between 2018 and 2021, I independently built native Android utility applications. As the apps gained organic algorithmic traction on Google Play, daily active users spiked, driving over 54 million cumulative engagement events. The sudden influx exposed severe UI stuttering and database lock contention during heavy background synchronization.",
      task:
        "I needed to scale the mobile architecture to sustain high-throughput telemetry and ad loading without dropping frames below 60fps or causing ANR (Application Not Responding) dialogs on budget Android devices.",
      action:
        "1. Re-architected data persistence: Migrated from blocking disk reads to asynchronous Room/SQLite with custom compound indexes, cutting query latency from 180ms to under 22ms.\n2. Implemented an in-memory ring-buffer for telemetry events that batched sync requests every 30 seconds rather than firing network calls per user interaction.\n3. Optimized AdMob mediation waterfalls: Introduced intelligent pre-caching for interstitial ads on background worker threads, eliminating the 2-second UI freeze when ads displayed.",
      result:
        "Scaled cleanly to 240,000+ organic users and 54M+ telemetry events. Crash-free user rate held steady at 99.6%, and AdMob fill rate improved by 34%, maximizing passive monetization while maintaining a 4.4-star Google Play rating.",
      metrics: "240K+ Users | 54M Events | 22ms Query Latency | 99.6% Crash-Free",
    },
    {
      id: "bug",
      tag: "Production Outage",
      title: "2. Diagnosing an Obscure Memory Leak and OEM Background Crash",
      situation:
        "Shortly after rolling out an update for an AI-powered conversational app, user crash reports spiked specifically on Samsung and Xiaomi Android 13/14 devices. Sentry logged intermittent Out Of Memory (OOM) fatal exceptions occurring 8 to 12 minutes into long chat sessions.",
      task:
        "Isolate and eradicate the root cause of the memory leak under tight timeline pressure without reverting the new AI conversational feature set.",
      action:
        "1. Replicated the crash using Android Studio Memory Profiler and Chrome Hermes Debugger heap snapshots across multiple OEM test devices.\n2. Identified two compounding issues: First, an uncleaned WebSocket listener inside a custom React hook was holding references to the parent view tree on navigation unmount. Second, base64 image strings returned from the AI model were retained in JavaScript closure memory instead of being streamed directly to temporary file storage.\n3. Patched the hook with strict cleanup teardowns and rewrote the image pipeline to use native filesystem URI pointers (react-native-fs/expo-file-system) with bounded LRU memory caching.",
      result:
        "Memory footprint during 30-minute sessions dropped from 380MB to a steady 74MB. OOM crashes dropped to zero, and the app's overall crash-free rate rebounded from 97.2% to 99.8% across 10,000+ subsequent sessions.",
      metrics: "Memory: 380MB -> 74MB | Crash-free: 97.2% -> 99.8% | Zero OOMs",
    },
    {
      id: "disagreement",
      tag: "Technical Disagreement",
      title: "3. Resolving Architectural Conflict: Zustand vs Redux Toolkit",
      situation:
        "During the architectural phase of a multi-module React Native app, an external consulting engineer strongly advocated for Redux Toolkit with redux-saga, arguing it was the traditional enterprise standard. I recognized that for our offline-first mobile app with frequent localized UI updates, Redux Toolkit added significant boilerplate and bundle weight.",
      task:
        "Build technical consensus on an optimal, maintainable state management architecture without creating friction or stalling the sprint timeline.",
      action:
        "1. Developed an objective evaluation matrix comparing Redux Toolkit against Zustand across four engineering criteria: bundle size, re-render granularity, boilerplate overhead, and DevTools inspection.\n2. Built two working proofs-of-concept demonstrating a complex multi-step form with persistent local storage. Zustand reduced state boilerplate by over 65% and shaved 42KB off the initial JS bundle.\n3. Showed how Zustand's transient updates (subscribing to state slices without triggering component re-renders) prevented frame drops during high-frequency gesture animations.",
      result:
        "The team unanimously adopted Zustand. Development velocity increased, new feature onboarding was completed in half the estimated time, and zero unnecessary re-render regressions occurred in production.",
      metrics: "-65% Boilerplate | -42KB Bundle Size | Unanimous Consensus",
    },
    {
      id: "deadline",
      tag: "Extreme Deadlines",
      title: "4. Fast-Tracking a Viral App Launch to Beat Market Trend",
      situation:
        "A sudden viral trend emerged around AI social icebreakers and party games on TikTok. We had an 11-day window to build, test, and release a high-quality React Native app to capture high-intent organic search volume on the App Store before larger competitors filled the space.",
      task:
        "Deliver a polished, crash-resistant cross-platform MVP to both Google Play and Apple App Store within 10 calendar days, including full App Store review approvals.",
      action:
        "1. Strictly scoped the MVP to core value: Cut non-essential authentication; used local device UUIDs and offline question packs combined with streaming Groq AI prompts.\n2. Parallelized workflows: While setting up UI components in Tailwind/NativeWind, I mocked backend AI responses with deterministic local JSON fixtures.\n3. Automated CI/CD early: Configured Expo EAS Build pipelines on Day 2 with Fastlane match and auto-submit credentials, enabling continuous automated TestFlight builds every evening for rapid beta testing.\n4. Prepared App Store metadata, localized screenshots, and privacy policy compliance ahead of time to avoid submission rejections.",
      result:
        "Submitted on Day 8, passed both Apple App Store and Google Play reviews on Day 10, and launched within the viral window. The app achieved over 8,000 installs in its first two weeks with a 4.6-star rating and zero critical hotfixes required.",
      metrics: "10 Days Concept-to-Store | 8,000 Installs in 14 Days | 4.6 Stars",
    },
    {
      id: "perf",
      tag: "Defending Performance",
      title: "5. Defending 60fps Frame Rates Against Business Pressure",
      situation:
        "A commercial partner requested embedding three separate heavyweight tracking and ad attribution SDKs alongside high-frequency full-screen interstitial video ads. Integrating them degraded app launch Time-to-Interactive by 1.8 seconds and caused severe frame stuttering during list scrolling on low-end Android hardware.",
      task:
        "Protect the user experience and 60fps scrolling performance while satisfying the business requirement for monetization and conversion tracking.",
      action:
        "1. Gathered objective performance telemetry: Captured systrace traces and React DevTools profiler recordings demonstrating that eager SDK initialization was blocking the JavaScript thread during app cold start.\n2. Proposed an architectural compromise: Deferred initialization of non-critical analytics SDKs until 4 seconds post-launch or after the user interacted with the main viewport.\n3. Migrated heavy FlatList components to Shopify FlashList with recycled native views, maintaining locked 60fps even when banner ads refreshed.\n4. Showed executives how a 1-second delay in TTI directly correlates with a 14% drop in Day-1 retention on the Play Store.",
      result:
        "Executive leadership approved the deferred initialization strategy. Cold-start TTI improved by 1.4 seconds, list scrolling stayed locked at 60fps, and ad revenue increased by 22% due to improved session duration and reduced early uninstalls.",
      metrics: "TTI: -1.4s | 60fps Maintained | +22% Ad Revenue | Zero Jank",
    },
    {
      id: "postmortem",
      tag: "Failure & Pivot",
      title: "6. Product Experiment Failure and Post-Mortem Pivot",
      situation:
        "We launched an experimental daily habit-tracking mobile utility. Despite positive initial downloads, Day-7 user retention plummeted to an alarming 6%, far below our 25% target.",
      task:
        "Conduct a blameless, rigorous post-mortem to uncover the failure root cause, avoid sunk cost fallacy, and salvage the core technology for a winning product direction.",
      action:
        "1. Analyzed product telemetry: Funnel analytics revealed that 68% of new users abandoned the app during the initial 5-step onboarding questionnaire.\n2. Conducted rapid qualitative user interviews with 12 churned users: Users found the onboarding intimidating and felt the app demanded too much manual input before demonstrating value.\n3. Made the hard decision to sunset the standalone habit tracker rather than pouring more engineering hours into a flawed premise.\n4. Repurposed the high-performance local SQLite caching and offline synchronization engine into an interactive party game app with zero-click instant play.",
      result:
        "The pivoted app achieved a Day-7 retention rate of 34% (a 5x improvement) and grew organically with minimal marketing. The experience reinforced the critical importance of measuring user drop-off immediately and shipping minimal friction onboarding.",
      metrics: "Day-7 Retention: 6% -> 34% (5x) | Cut Onboarding Steps: 5 -> 0",
    },
  ];

  const CULTURE_QUESTIONS = [
    {
      q: "Why did you leave civil services preparation and come back to tech?",
      script:
        "I entered civil services preparation because I wanted to challenge my intellectual limits and contribute at a systemic level. Qualifying for BPSC Mains three consecutive times gave me deep analytical rigor and validated my discipline. But as I reflected on where I feel the most genuine energy and passion, it has always been in building software. In tech, the feedback loop is immediate: you write code, deploy an update, and thousands of real users experience the benefit within minutes. Returning to engineering and shipping five production apps at Destya Studio gave me absolute certainty that mobile product engineering is the craft I want to master for the rest of my career.",
      whyItWorks: "Honors the past effort while emphasizing the undeniable advantage of tech's fast feedback loop and immediate impact.",
    },
    {
      q: "Why do you want to work for our company instead of continuing to run your own apps at Destya Studio?",
      script:
        "At Destya Studio, I loved the zero-to-one phase of taking an idea, architecting it, and shipping it live to stores. But as a solo builder, your time is fragmented across UI design, App Store marketing, customer support, and business operations. My greatest strength and true passion is deep technical mobile engineering: profiling Hermes bytecode, optimizing native UI hierarchies, architecting clean state machines, and writing resilient production code. I want to dedicate 100% of my energy to engineering alongside a world-class team, working on a complex product at scale where my technical contributions have multi-million user impact.",
      whyItWorks: "Frames the transition not as a retreat, but as a deliberate desire to specialize and achieve higher engineering leverage.",
    },
    {
      q: "You worked independently for a long time. Will you get bored or frustrated working within a structured corporate hierarchy?",
      script:
        "Not at all. In fact, that is exactly what I am seeking. When you build independently, you are responsible for the entire pipeline from Gradle configs to store review appeals. While that builds broad architectural empathy, it also means you spend time on operational overhead. Working within a structured engineering organization means having dedicated product managers, UX researchers, QA automation, and senior engineering peers to review pull requests and debate system design. I thrive on rigorous code reviews, structured RFC discussions, and collaborative sprint planning. Having enterprise structure allows me to channel my full velocity into exceptional mobile code.",
      whyItWorks: "Dismantles the 'lone wolf' stigma by showing genuine enthusiasm for peer code review, RFCs, and collaborative teamwork.",
    },
    {
      q: "Where do you see yourself in 3 to 5 years?",
      script:
        "In 3 to 5 years, I see myself as a Senior or Staff Mobile Engineer within this engineering organization, recognized as an internal domain authority on cross-platform performance, native module architecture, and developer tooling. I want to be the engineer who mentors junior developers, establishes mobile best practices, optimizes CI/CD pipeline build times, and drives major architectural migrations, such as fully transitioning core modules to the React Native New Architecture. My goal is deep technical leadership on the Individual Contributor track.",
      whyItWorks: "Shows long-term commitment to the IC engineering track without triggering hiring manager fears of quitting to launch a startup.",
    },
    {
      q: "Tell me about a time you received critical negative feedback and how you responded.",
      script:
        "Early in a release cycle, a senior engineering reviewer gave me critical feedback on a pull request, noting that while my feature worked perfectly on the happy path, my error handling was too implicit and relied on generic try-catch blocks without clear user-facing recovery states or structured telemetry logging. Initially, it was tough to hear because I had focused heavily on UI polish. But I stepped back, thanked the reviewer, and realized they were completely right: in mobile, network drops and edge cases are the norm, not the exception. I refactored the entire module to use an explicit Result type pattern with graceful offline fallback screens and categorized Sentry error tags. That feedback permanently upgraded my engineering mindset to always treat edge cases and failure modes as first-class citizens.",
      whyItWorks: "Shows vulnerability, emotional maturity, zero defensiveness, and permanent technical improvement resulting from critique.",
    },
  ];

  const NEGOTIATION_MODULES = {
    availability: {
      title: "1. The Psychology of Immediate Availability",
      subtitle: "Turn 'I need a job fast' into 'I solve your painful hiring bottleneck today'",
      content:
        "Most senior candidates have 60 to 90 day notice periods in India or several weeks of transition in the US/Europe. For engineering managers with sprint deadlines, every empty seat is a burning operational fire. Your zero notice period is an immense competitive advantage, not a weakness.",
      script:
        "I have closed out all my prior client and studio commitments, meaning I have a zero-day notice period. If we reach an agreement, I am ready to complete onboarding and begin committing code to your repository this coming Monday. You won't have to wait two to three months for an engineer to arrive; I can solve your team's immediate bandwidth constraints next week.",
      badge: "Highest Leverage Asset",
    },
    ctc: {
      title: "2. Deflecting Early Salary & CTC Questions",
      subtitle: "Never give away your anchor number before they have fallen in love with your skill",
      content:
        "When recruiters ask in the first 10 minutes: 'What was your last CTC?' or 'What are your salary expectations?', answering early caps your upside. Deflect politely back to the scope of the role.",
      script:
        "Because my recent work at Destya Studio involved full-cycle independent product ownership, direct monetization, and equity, standard past salary metrics don't provide an apples-to-apples comparison. I am primarily focused on finding the right long-term engineering fit where I can deliver massive impact immediately. What is the approved compensation band you have budgeted for this role based on the seniority and technical depth you are evaluating?",
      badge: "Anchor Protection",
    },
    lowball: {
      title: "3. Responding to an Initial Lowball Offer",
      subtitle: "Professional, gracious, yet firmly anchored to market reality",
      content:
        "If an offer comes in below market value, never show anger or accept immediately. Validate the excitement, anchor to market data, and offer a clear path to closing.",
      script:
        "Thank you so much for extending this offer. I truly enjoyed meeting the engineering team and I am very enthusiastic about the product roadmap we discussed. Looking closely at the financial package, the base salary of [Offer Amount] is below what I anticipated for an engineer who brings full-cycle native Android and React Native 0.76+ architecture capabilities with zero notice period. Based on current market standards and the immediate value I will deliver from Day 1, I am looking for a base of [Target Amount, e.g. 15-18 LPA or $35K-$45K]. If we can align on that number, I am ready to sign the offer letter today and begin on Monday.",
      badge: "Value Anchoring",
    },
    close: {
      title: "4. The 48-Hour Verbal Closing Script",
      subtitle: "How to accelerate a positive final interview into a formal written offer",
      content:
        "At the end of your final technical or culture interview, take control of the narrative to close the loop rapidly before the weekend or holiday freeze.",
      script:
        "I want to thank you for a fantastic set of technical conversations today. Having heard about the challenges your team is tackling with mobile performance and release velocity, I am 100% confident that my background in native mobile scaling, JSI internals, and automated CI/CD makes this a mutual home run. I have other active conversations progressing toward final rounds, but your team is my top choice. If we can finalize an offer within the next 48 hours, I am prepared to cancel my other interview processes and commit my full focus to your team starting next week.",
      badge: "48-Hour Close",
    },
  };

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-32">
      <SiteNav activePath="/prep" />

      {/* Hero Header */}
      <header className="pt-32 pb-12 px-6 max-w-5xl mx-auto border-b border-border">
        <Link
          href="/prep"
          className="inline-flex items-center text-xs font-mono text-secondary hover:text-accent mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Mission Control Dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono text-xs">
            <UserCheck className="w-3 h-3 mr-1 inline" /> Executive Career &amp; Narrative Playbook
          </Badge>
          <span className="text-secondary text-xs font-mono">Word-for-Word Verbal Scripts &amp; Strategies</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Behavioral, Sabbatical &amp; <span className="text-accent">Storytelling Masterclass</span>
        </h1>
        <p className="text-secondary text-base md:text-lg leading-relaxed max-w-3xl">
          An exhaustive, field-tested verbal playbook designed specifically for Amit Kumar. Master first impressions, turn the 2022-2024 BPSC Civil Services sabbatical into an undeniable competitive advantage, articulate Destya Studio with enterprise credibility, deliver flawless STAR stories, and command top compensation.
        </p>

        {/* Quick Nav Anchors */}
        <div className="mt-8 flex flex-wrap gap-2 text-xs font-mono">
          <a href="#pitch" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            1. Elevator Pitch
          </a>
          <a href="#sabbatical" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            2. BPSC Sabbatical
          </a>
          <a href="#destya" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            3. Destya &amp; Team Player
          </a>
          <a href="#star" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            4. STAR Stories
          </a>
          <a href="#culture" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            5. Tough Questions
          </a>
          <a href="#negotiation" className="px-3 py-1.5 rounded-lg bg-surface border border-border hover:border-accent transition-colors">
            6. Negotiation &amp; Closing
          </a>
        </div>
      </header>

      {/* Main Content Modules */}
      <main className="max-w-5xl mx-auto px-6 py-12 space-y-20">

        {/* MODULE 1: The 60-Second Verbal Pitch */}
        <section id="pitch" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 01</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                The 60-Second Verbal Elevator Pitch
              </h2>
            </div>
          </div>

          <div className="bg-surface/50 border border-border rounded-xl p-5 text-sm text-secondary space-y-3">
            <p className="font-semibold text-primary">The 3-Part Winning Formula:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              <div className="p-3.5 rounded-lg bg-background border border-border">
                <span className="text-xs font-mono text-accent font-bold block mb-1">Part 1: The Hook</span>
                <p className="text-xs text-secondary">
                  Scale &amp; Production Proof. State 240K+ users and 54M+ events immediately to anchor your seniority.
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-background border border-border">
                <span className="text-xs font-mono text-accent font-bold block mb-1">Part 2: The Journey</span>
                <p className="text-xs text-secondary">
                  Systems Rigor. Frame the BPSC gap as high-stamina discipline combined with continuous modern architectural study.
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-background border border-border">
                <span className="text-xs font-mono text-accent font-bold block mb-1">Part 3: Value Proposition</span>
                <p className="text-xs text-secondary">
                  5+ shipped apps at Destya Studio, full-cycle ownership, zero notice period, ready to commit code Day 1.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Variant Tabs */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {Object.keys(ELEVATOR_PITCHES).map((key) => (
                <button
                  key={key}
                  onClick={() => setPitchVariant(key)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                    pitchVariant === key
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "bg-surface border border-border text-secondary hover:text-primary"
                  }`}
                >
                  {key === "30s" ? "30s Rapid (Recruiter)" : key === "60s" ? "60s Core (Hiring Manager)" : "90s Deep (Architect / EM)"}
                </button>
              ))}
            </div>

            <Card className="p-6 md:p-8 bg-surface border-border space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b border-border">
                <div>
                  <h3 className="text-lg font-bold text-primary">{ELEVATOR_PITCHES[pitchVariant].title}</h3>
                  <p className="text-xs font-mono text-accent mt-0.5">{ELEVATOR_PITCHES[pitchVariant].duration}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(ELEVATOR_PITCHES[pitchVariant].script, `pitch-${pitchVariant}`)}
                  className="self-start sm:self-auto font-mono text-xs"
                >
                  {copiedId === `pitch-${pitchVariant}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Copied Script!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Script
                    </>
                  )}
                </Button>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border text-xs text-secondary">
                <span className="font-bold text-primary block mb-1 font-mono uppercase">Context &amp; Best Used For:</span>
                {ELEVATOR_PITCHES[pitchVariant].bestFor}
              </div>

              {/* Script Box */}
              <div className="p-6 rounded-xl bg-[#0d1117] border border-border/80 font-serif text-sm md:text-base text-gray-200 leading-relaxed whitespace-pre-line border-l-4 border-l-accent shadow-inner">
                {ELEVATOR_PITCHES[pitchVariant].script}
              </div>

              {/* Delivery Cues */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono uppercase text-accent font-bold tracking-wider block">
                  Delivery Cues &amp; Vocal Inflection:
                </span>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {ELEVATOR_PITCHES[pitchVariant].cues.map((cue, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-background border border-border text-xs">
                      <span className="font-mono text-primary font-bold block mb-1">[{cue.label}]</span>
                      <span className="text-secondary">{cue.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* MODULE 2: The 2022-2024 Sabbatical */}
        <section id="sabbatical" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 02</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                Mastering the 2022-2024 BPSC Sabbatical
              </h2>
            </div>
          </div>

          <div className="bg-surface/50 border border-border rounded-xl p-5 text-sm text-secondary leading-relaxed space-y-2">
            <p className="text-primary font-semibold">The Mindset Shift:</p>
            <p>
              Never speak of your sabbatical with a defensive or apologetic tone. Qualifying for the Bihar Public Service Commission (BPSC) Mains examinations three consecutive times requires elite cognitive stamina, analytical speed, and composure under pressure that 99% of candidates never develop. Frame it as deliberate character-building followed by a decisive return to software.
            </p>
          </div>

          {/* Persona Tabs */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSabbaticalPersona("hr")}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  sabbaticalPersona === "hr"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-surface border border-border text-secondary hover:text-primary"
                }`}
              >
                Persona A: HR &amp; Talent Acquisition
              </button>
              <button
                onClick={() => setSabbaticalPersona("em")}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  sabbaticalPersona === "em"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-surface border border-border text-secondary hover:text-primary"
                }`}
              >
                Persona B: Engineering Manager / Tech Lead
              </button>
              <button
                onClick={() => setSabbaticalPersona("founder")}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                  sabbaticalPersona === "founder"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "bg-surface border border-border text-secondary hover:text-primary"
                }`}
              >
                Persona C: Startup Founder / CTO
              </button>
            </div>

            <Card className="p-6 md:p-8 bg-surface border-border space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-3 border-b border-border">
                <div>
                  <h3 className="text-lg font-bold text-primary">{SABBATICAL_SCRIPTS[sabbaticalPersona].persona}</h3>
                  <p className="text-xs text-secondary mt-1">{SABBATICAL_SCRIPTS[sabbaticalPersona].summary}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyToClipboard(SABBATICAL_SCRIPTS[sabbaticalPersona].script, `sabb-${sabbaticalPersona}`)}
                  className="self-start sm:self-auto font-mono text-xs"
                >
                  {copiedId === `sabb-${sabbaticalPersona}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Copied Script!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Script
                    </>
                  )}
                </Button>
              </div>

              {/* Verbatim Script */}
              <div className="p-6 rounded-xl bg-[#0d1117] border border-border/80 font-serif text-sm md:text-base text-gray-200 leading-relaxed border-l-4 border-l-amber-500 shadow-inner">
                "{SABBATICAL_SCRIPTS[sabbaticalPersona].script}"
              </div>

              {/* Traps vs Strengths */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs space-y-2">
                  <span className="font-mono text-rose-400 font-bold flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" /> Traps to Avoid:
                  </span>
                  <ul className="space-y-1.5 text-rose-200/90 list-disc list-inside">
                    {SABBATICAL_SCRIPTS[sabbaticalPersona].traps.map((trap, idx) => (
                      <li key={idx}>{trap}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-2">
                  <span className="font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Why This Script Wins:
                  </span>
                  <ul className="space-y-1.5 text-emerald-200/90 list-disc list-inside">
                    {SABBATICAL_SCRIPTS[sabbaticalPersona].strengths.map((str, idx) => (
                      <li key={idx}>{str}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Hard Sabbatical Objections */}
          <div className="space-y-4 pt-4">
            <h3 className="text-xl font-bold text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Handling Aggressive Follow-up Pushback
            </h3>
            <p className="text-xs text-secondary">
              When interviewers press harder on the gap, deliver these word-for-word rebuttals with calm certainty:
            </p>

            <div className="space-y-3">
              {HARD_OBJECTIONS.map((item, idx) => (
                <Card key={idx} className="p-5 bg-surface border-border space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <Badge variant="outline" className="text-amber-400 border-amber-400/30 bg-amber-400/10 text-[10px] font-mono mb-1.5">
                        {item.short}
                      </Badge>
                      <h4 className="text-sm font-bold text-primary">"{item.q}"</h4>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(item.a, `obj-${idx}`)}
                      className="font-mono text-xs"
                    >
                      {copiedId === `obj-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    </Button>
                  </div>
                  <div className="p-4 rounded-lg bg-background border border-border text-xs text-secondary leading-relaxed font-serif">
                    "{item.a}"
                  </div>
                  <div className="text-[11px] text-rose-400/90 bg-rose-500/5 px-3 py-1.5 rounded border border-rose-500/10">
                    <strong className="font-mono uppercase">Danger Zone:</strong> {item.trap}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* MODULE 3: Destya Studio & Team Player Transition */}
        <section id="destya" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 03</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                Destya Studio &amp; Transition to Engineering Teams
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-surface border-border space-y-4">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-accent" />
                <h3 className="text-base font-bold text-primary">Explaining Destya Studio with 100% Credibility</h3>
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                Position Destya Studio as an independent mobile product studio where you took full technical ownership of cross-platform mobile apps:
              </p>
              <div className="p-4 rounded-xl bg-background border border-border text-xs font-serif text-secondary leading-relaxed space-y-2">
                <p>
                  "At Destya Studio, I operated as Lead Mobile Engineer responsible for full-cycle architecture. I designed, built, and shipped 5+ production React Native apps across Google Play and Apple App Store, including Spinny (Spin the Wheel), AI Icebreaker, and Trivia Quiz AI.
                </p>
                <p>
                  I architected offline-first state synchronization with Cloud Firestore, integrated low-latency Groq AI completions, configured AdMob mediation, and automated the entire build and submission lifecycle using Expo EAS and Fastlane."
                </p>
              </div>
              <div className="text-[11px] font-mono text-accent">
                Highlights: Product-Market Fit Discovery | Multi-Store Deployments | Native SDK Performance
              </div>
            </Card>

            <Card className="p-6 bg-surface border-border space-y-4">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-accent" />
                <h3 className="text-base font-bold text-primary">Overcoming the "Solo vs Team Player" Bias</h3>
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                When interviewers ask if you can adapt to collaborative corporate sprint workflows, emphasize your rigorous software standards:
              </p>
              <div className="p-4 rounded-xl bg-background border border-border text-xs font-serif text-secondary leading-relaxed space-y-2">
                <p>
                  "Even when shipping independently, I maintained strict enterprise engineering standards: trunk-based development with clean feature branches, semantic versioning, automated GitHub Actions for ESLint and TypeScript checking, and end-to-end device testing.
                </p>
                <p>
                  Furthermore, I regularly collaborated with freelance UI/UX designers, managed beta cohorts of 20+ TestFlight and Google Play internal testers, and translated customer feedback directly into weekly releases. I am eager to join a dedicated team where I can collaborate on PR reviews and system design RFCs."
                </p>
              </div>
              <div className="text-[11px] font-mono text-emerald-400">
                Highlights: Git Hygiene | Semantic Versioning | Automated CI/CD | Cross-Functional Collaboration
              </div>
            </Card>
          </div>

          {/* Enterprise Best Practices Checklist */}
          <Card className="p-6 bg-surface/60 border-border space-y-4">
            <h4 className="text-sm font-bold text-primary font-mono uppercase tracking-wider flex items-center gap-2">
              <Terminal className="w-4 h-4 text-accent" />
              Enterprise Standards Amit Leverages in Every Mobile Repo
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-background border border-border">
                <span className="font-bold text-primary block mb-1">Git Discipline</span>
                <span className="text-secondary text-[11px]">
                  Trunk-based development, scoped feature branches (feat/, fix/), atomic PRs, conventional commits.
                </span>
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <span className="font-bold text-primary block mb-1">Type Safety</span>
                <span className="text-secondary text-[11px]">
                  Strict TypeScript configs, zero 'any' policy, Zod runtime schema validation on API payloads.
                </span>
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <span className="font-bold text-primary block mb-1">Automated CI/CD</span>
                <span className="text-secondary text-[11px]">
                  GitHub Actions workflows, automated EAS/Fastlane builds, semantic tagging, automated store drops.
                </span>
              </div>
              <div className="p-3 rounded-lg bg-background border border-border">
                <span className="font-bold text-primary block mb-1">Telemetry &amp; Health</span>
                <span className="text-secondary text-[11px]">
                  Sentry error tracking, Firebase Crashlytics, real-time ANR monitoring, 99.5%+ crash-free threshold.
                </span>
              </div>
            </div>
          </Card>
        </section>

        {/* MODULE 4: The STAR Framework (6 Core Stories) */}
        <section id="star" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 04</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                The STAR Framework for Mobile Engineering
              </h2>
            </div>
          </div>

          <p className="text-sm text-secondary leading-relaxed">
            Every technical behavioral question should be answered in 2 to 3 minutes using Situation, Task, Action, and Result with quantifiable metrics. Select any story below to view its complete transcript:
          </p>

          {/* Story Selector Cards */}
          <div className="space-y-4">
            {STAR_STORIES.map((story, idx) => {
              const isExpanded = expandedStory === idx;
              return (
                <Card
                  key={story.id}
                  className={`border transition-all overflow-hidden ${
                    isExpanded ? "bg-surface border-accent/40 shadow-lg" : "bg-surface/50 border-border hover:border-border/80"
                  }`}
                >
                  <div
                    onClick={() => setExpandedStory(isExpanded ? -1 : idx)}
                    className="p-5 cursor-pointer flex items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-xs font-mono bg-accent/10 border-accent/30 text-accent">
                        {story.tag}
                      </Badge>
                      <h3 className="text-base font-bold text-primary">{story.title}</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden md:inline text-xs font-mono text-emerald-400 font-semibold">
                        {story.metrics.split("|")[0]}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-secondary" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-secondary" />
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-5 pb-6 pt-2 border-t border-border space-y-6">
                      <div className="flex justify-between items-center bg-background/50 p-3 rounded-lg border border-border">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-mono text-emerald-400 font-bold">{story.metrics}</span>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const fullText = `Situation:\n${story.situation}\n\nTask:\n${story.task}\n\nAction:\n${story.action}\n\nResult:\n${story.result}`;
                            copyToClipboard(fullText, `star-${story.id}`);
                          }}
                          className="font-mono text-xs"
                        >
                          {copiedId === `star-${story.id}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Copied Full Story!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy STAR Story
                            </>
                          )}
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
                        <div className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                          <span className="font-mono text-accent font-bold block uppercase tracking-wider">
                            Situation (The Context)
                          </span>
                          <p className="text-secondary">{story.situation}</p>
                        </div>

                        <div className="p-4 rounded-xl bg-background border border-border space-y-1.5">
                          <span className="font-mono text-accent font-bold block uppercase tracking-wider">
                            Task (The Engineering Goal)
                          </span>
                          <p className="text-secondary">{story.task}</p>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-background border border-border space-y-2 text-xs leading-relaxed">
                        <span className="font-mono text-accent font-bold block uppercase tracking-wider">
                          Action (Exact Engineering Steps Taken)
                        </span>
                        <div className="text-secondary whitespace-pre-line font-mono text-[11px] bg-[#0d1117] p-3 rounded-lg border border-border/80">
                          {story.action}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1.5 text-xs leading-relaxed">
                        <span className="font-mono text-emerald-400 font-bold block uppercase tracking-wider">
                          Result &amp; Business Impact
                        </span>
                        <p className="text-emerald-100/90">{story.result}</p>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </section>

        {/* MODULE 5: Culture Fit Masterclass (The Tough Questions) */}
        <section id="culture" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 05</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                Culture Fit Masterclass (The Tough Questions)
              </h2>
            </div>
          </div>

          <p className="text-sm text-secondary leading-relaxed">
            These questions test self-awareness, long-term commitment, and team dynamics. Here are the exact scripts calibrated for Amit's profile:
          </p>

          <div className="space-y-4">
            {CULTURE_QUESTIONS.map((item, idx) => {
              const isExpanded = expandedFaq === idx;
              return (
                <Card
                  key={idx}
                  className={`border transition-all overflow-hidden ${
                    isExpanded ? "bg-surface border-accent/40" : "bg-surface/50 border-border"
                  }`}
                >
                  <div
                    onClick={() => setExpandedFaq(isExpanded ? -1 : idx)}
                    className="p-5 cursor-pointer flex items-center justify-between gap-4 select-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-accent/10 text-accent font-mono text-xs flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <h3 className="text-sm md:text-base font-bold text-primary">{item.q}</h3>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-secondary" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-secondary" />
                    )}
                  </div>

                  {isExpanded && (
                    <div className="px-5 pb-6 pt-2 border-t border-border space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono text-accent uppercase font-bold">Word-for-Word Verbal Script:</span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(item.script, `faq-${idx}`)}
                          className="font-mono text-xs"
                        >
                          {copiedId === `faq-${idx}` ? (
                            <>
                              <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Script
                            </>
                          )}
                        </Button>
                      </div>

                      <div className="p-5 rounded-xl bg-[#0d1117] border border-border font-serif text-sm text-gray-200 leading-relaxed border-l-4 border-l-accent">
                        "{item.script}"
                      </div>

                      <div className="p-3.5 rounded-lg bg-background border border-border text-xs text-secondary flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-primary font-mono">Why This Script Works: </strong>
                          {item.whyItWorks}
                        </div>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </section>

        {/* MODULE 6: Compensation & Urgency Negotiation */}
        <section id="negotiation" className="space-y-8 scroll-mt-24">
          <div className="flex items-center gap-3 pb-3 border-b border-border">
            <div className="p-2 rounded-lg bg-accent/10 text-accent">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">Module 06</span>
              <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
                Compensation &amp; Urgency Negotiation Playbook
              </h2>
            </div>
          </div>

          <p className="text-sm text-secondary leading-relaxed">
            Negotiation is an exercise in leverage, empathy, and speed. Leverage your immediate availability (zero notice period) to close offers at top-tier market compensation.
          </p>

          {/* Interactive Negotiation Tabs */}
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {Object.keys(NEGOTIATION_MODULES).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveNegotiationTab(key)}
                  className={`p-3 rounded-lg text-xs font-mono font-semibold transition-all text-left ${
                    activeNegotiationTab === key
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "bg-surface border border-border text-secondary hover:text-primary"
                  }`}
                >
                  <span className="block text-[10px] uppercase opacity-80">Phase {key === "availability" ? "1" : key === "ctc" ? "2" : key === "lowball" ? "3" : "4"}</span>
                  <span className="truncate block">{NEGOTIATION_MODULES[key].title.split(".")[1]}</span>
                </button>
              ))}
            </div>

            <Card className="p-6 md:p-8 bg-surface border-border space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 pb-4 border-b border-border">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className="text-xs font-mono bg-accent/10 border-accent/30 text-accent">
                      {NEGOTIATION_MODULES[activeNegotiationTab].badge}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-primary">
                    {NEGOTIATION_MODULES[activeNegotiationTab].title}
                  </h3>
                  <p className="text-xs text-secondary mt-0.5">
                    {NEGOTIATION_MODULES[activeNegotiationTab].subtitle}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    copyToClipboard(
                      NEGOTIATION_MODULES[activeNegotiationTab].script,
                      `neg-${activeNegotiationTab}`
                    )
                  }
                  className="self-start sm:self-auto font-mono text-xs"
                >
                  {copiedId === `neg-${activeNegotiationTab}` ? (
                    <>
                      <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> Copied Script!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Script
                    </>
                  )}
                </Button>
              </div>

              <div className="p-4 rounded-xl bg-background border border-border text-xs text-secondary leading-relaxed">
                <span className="font-bold text-primary block mb-1 font-mono uppercase">Psychological Rationale:</span>
                {NEGOTIATION_MODULES[activeNegotiationTab].content}
              </div>

              <div className="p-6 rounded-xl bg-[#0d1117] border border-border/80 font-serif text-sm md:text-base text-gray-200 leading-relaxed border-l-4 border-l-emerald-500 shadow-inner">
                "{NEGOTIATION_MODULES[activeNegotiationTab].script}"
              </div>
            </Card>
          </div>

          {/* Quick Rules of Thumb */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-surface border border-border text-xs space-y-1.5">
              <span className="font-mono text-accent font-bold block">1. Never Reveal Past CTC</span>
              <p className="text-secondary">
                Your past earnings as an independent builder have zero relevance to the corporate budget allocated for this role.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-border text-xs space-y-1.5">
              <span className="font-mono text-accent font-bold block">2. Compete on Total Velocity</span>
              <p className="text-secondary">
                Hiring managers pay premium compensation for zero-risk candidates who can ship on Day 1 without 60-day lag times.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-border text-xs space-y-1.5">
              <span className="font-mono text-accent font-bold block">3. Always Negotiate on Base</span>
              <p className="text-secondary">
                Bonuses and paper ESOPs can fluctuate; anchor your target directly on the guaranteed monthly fixed base salary.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Navigation */}
      <footer className="max-w-5xl mx-auto px-6 pt-12 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link href="/prep/reading/technical-qa">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: Technical Q&amp;A Playbook
          </Button>
        </Link>
        <Link href="/prep/reading/coding-patterns">
          <Button variant="primary" size="sm">
            Next: Coding Patterns Cheatsheet <ArrowLeft className="w-4 h-4 ml-1.5 rotate-180" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
