import Link from "next/link";
import { ArrowLeft, Code2, CheckCircle2, AlertTriangle, Layers, Cpu, Database, Shield } from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const metadata = {
  title: "Complete Technical Interview Q&A Playbook | Mobile & React Native",
  robots: { index: false, follow: false },
};

const QA_SECTIONS = [
  {
    title: "1. React Native New Architecture & Internals",
    icon: Cpu,
    items: [
      {
        q: "What is the React Native New Architecture, and why did the ecosystem move away from the Bridge?",
        a: "The legacy architecture relied on an asynchronous, JSON-serialization-based 'Bridge' where JavaScript and native threads passed string messages over a queue. This created serialization overhead, blocked layout measurements, and caused frame drops during fast scrolling.\n\nThe New Architecture replaces the Bridge with JSI (JavaScript Interface), allowing the JS engine (Hermes) to hold direct C++ memory pointers to host objects. Fabric replaces UIManager with an immutable C++ shadow tree and thread-safe Yoga layout. TurboModules replace eager native modules with lazy-loaded modules generated with build-time type safety via Codegen.",
        trap: "Don't just say 'it is faster'. Explain that JSI enables synchronous execution and shared memory, preventing layout thrashing and UI jank."
      },
      {
        q: "What is JSI (JavaScript Interface), and how does it execute synchronous code?",
        a: "JSI is a lightweight, general-purpose C++ API layer. It decouples the JavaScript engine from React Native and exposes C++ host objects directly to the JavaScript runtime. JS can invoke methods on these host objects synchronously, exactly like calling a native browser API like window.performance.now(). This allows synchronous layout measurement without waiting for an async bridge round-trip.",
        trap: "Avoid confusing JSI with a new JS engine; JSI is the interface layer that connects engines like Hermes or V8 to C++."
      },
      {
        q: "What are TurboModules, and how does Codegen guarantee type safety?",
        a: "In the old architecture, all native modules (camera, push notifications, storage) were eagerly instantiated at app launch, bloating startup time. TurboModules are loaded lazily: the native module is only allocated when JavaScript first calls it.\n\nCodegen takes a static TypeScript or Flow specification file (e.g. Spec.ts) and automatically generates the C++ interfaces, JSI bindings, and native protocols during the Gradle/CocoaPods build phase. If your JS calls an invalid parameter type, it fails at build time, preventing runtime type-mismatch crashes.",
        trap: "Mentioning manual RCT_EXPORT_METHOD without mentioning TypeScript Codegen spec files."
      },
      {
        q: "Why does Hermes engine improve mobile startup time (TTI)?",
        a: "Traditional JS engines on mobile (like JSC) parse raw JavaScript text at runtime on app launch, which is CPU-heavy on mobile chips. Hermes compiles JavaScript into optimized bytecode ahead-of-time (AOT) during the app build process. The APK/IPA ships pre-compiled bytecode, allowing instant execution without runtime parsing, cutting Time-to-Interactive (TTI) and memory footprint drastically.",
        trap: "Thinking Hermes makes numerical calculations run 10x faster; its primary win is app cold-start time and garbage collection efficiency."
      }
    ]
  },
  {
    title: "2. Mobile Performance, Lists & Memory Optimization",
    icon: Layers,
    items: [
      {
        q: "Why do FlatLists drop frames during rapid scrolling, and how does FlashList solve it?",
        a: "FlatList creates and destroys native view components as items enter and leave the viewport. When scrolling rapidly, the JS thread cannot instantiate views and calculate Yoga layouts fast enough, leading to blank white boxes.\n\nShopify FlashList solves this by recycling existing view components (similar to Android's native RecyclerView). Instead of destroying views, it retains a small pool of native views and simply swaps out the data props, reducing native view hierarchy mutations by up to 80% and maintaining locked 60fps.",
        trap: "Forgetting to emphasize getItemLayout for fixed-height items or passing anonymous arrow functions in renderItem."
      },
      {
        q: "How do you diagnose and fix a memory leak in a production React Native app?",
        a: "1. Telemetry: Monitor crash-free rates and out-of-memory (OOM) spikes via Sentry and Firebase Crashlytics.\n2. Profiling: Use Android Studio Memory Profiler or Xcode Instruments (Allocations/Leaks) to capture heap dumps during navigation cycles.\n3. Common Culprits: Unsubscribed event listeners, intervals/timeouts retained in useEffect without cleanups, detached view hierarchies retained in global state/caches, or uncompressed high-res images held in memory.\n4. Fix: Guarantee cleanup returns in all useEffect hooks and use weak references or bounded LRU caches for media.",
        trap: "Assuming the JavaScript garbage collector handles native view and image memory automatically."
      },
      {
        q: "What is the difference between the JavaScript Thread and the Native UI Thread?",
        a: "React Native operates with distinct thread boundaries:\n- JavaScript Thread: Executes React component logic, state updates, business algorithms, and API calls.\n- Native Main/UI Thread: Handles touch events, gestures, platform layout rendering, and native view animations.\n\nIf the JS thread is blocked by a heavy JSON parse or complex loop, the UI thread can still animate transforms if useNativeDriver: true or Reanimated worklets are used. But if calculations run on the JS thread without native drivers, animations stutter and frame drops occur.",
        trap: "Animating layout properties like width, height, margin with standard Animated, which cannot run on the native driver."
      }
    ]
  },
  {
    title: "3. State Management, Caching & Offline Resilience",
    icon: Database,
    items: [
      {
        q: "How do you architect an offline-first mobile app with synchronization?",
        a: "1. Three-Tier Storage: Ephemeral UI state (Zustand/React state), server query cache (TanStack Query), and persistent local disk (AsyncStorage / MMKV).\n2. Optimistic UI: Update local state immediately so user sees zero latency, appending a local pending flag.\n3. Background Queue: If offline, serialize pending actions into a local mutation queue in AsyncStorage.\n4. Sync on Reconnect: Use NetInfo listener to trigger sequential queue draining with exponential backoff on retry.\n5. Conflict Resolution: Use timestamp vectors, server-authoritative timestamps, or last-write-wins (LWW) depending on business criticality.",
        trap: "Storing large binary blobs or uncompressed data directly into AsyncStorage (it has a ~6MB soft limit on Android)."
      },
      {
        q: "When would you choose MMKV over AsyncStorage in React Native?",
        a: "AsyncStorage is asynchronous, stores data as raw key-value strings in SQLite/SharedPreferences, and incurs bridge/JSI serialization delay. MMKV (by Tencent) uses mmap (memory-mapped files), allowing direct synchronous read and write in C++ memory. MMKV is ~30x faster than AsyncStorage, handles encrypted storage with AES encryption natively, and supports synchronous access during app startup.",
        trap: "Using MMKV for massive multi-megabyte files instead of relational SQLite or file-system storage."
      }
    ]
  },
  {
    title: "4. JavaScript & TypeScript Core Fundamentals",
    icon: Code2,
    items: [
      {
        q: "Explain the JavaScript Event Loop, Call Stack, Microtasks, and Macrotasks.",
        a: "JavaScript is single-threaded. Synchronous code executes on the Call Stack.\nWhen asynchronous callbacks resolve, they enter queues:\n1. Microtask Queue: Includes Promise.then/catch/finally, queueMicrotask, MutationObserver. The engine completely drains the microtask queue to exhaustion before rendering or moving to the next task.\n2. Macrotask Queue: Includes setTimeout, setInterval, I/O, setImmediate. Executes ONE macrotask per event loop tick, then immediately checks and drains any pending microtasks.\n\nMicrotask starvation occurs if a recursive microtask keeps generating new microtasks, freezing the UI thread.",
        trap: "Thinking setTimeout(fn, 0) runs immediately. It must wait for the call stack and all microtasks to clear."
      },
      {
        q: "How does Prototypal Inheritance work, and what happens during a property lookup?",
        a: "Every JavaScript object has an internal [[Prototype]] link (__proto__). When accessing obj.prop:\n1. The runtime checks if prop exists on obj itself (hasOwnProperty).\n2. If not found, it traverses obj.__proto__ up the prototype chain.\n3. It continues climbing until it finds the property or reaches Object.prototype.__proto__, which is null.\nES6 class syntax is syntactic sugar over constructor functions and prototype delegations.",
        trap: "Assuming JavaScript creates full deep copies of methods on every class instance."
      },
      {
        q: "What is a Closure, and where have you practically used it in React Native?",
        a: "A closure is the combination of a function bundled together with references to its surrounding lexical environment. In React Native, closures are used in:\n1. Custom hooks (e.g. useDebounce retaining timer IDs across renders).\n2. Factory functions and private state encapsulation.\n3. Event handlers retaining specific item IDs inside list renders.\nDanger: If an event listener closes over a stale state variable without proper dependency arrays, it creates a 'stale closure' bug.",
        trap: "Forgetting to explain how closures can retain memory if event listeners are not cleaned up in useEffect."
      }
    ]
  },
  {
    title: "5. Mobile System Design & Native Bridge",
    icon: Shield,
    items: [
      {
        q: "How do you architect universal deep linking (App Links & Universal Links)?",
        a: "1. Configuration: Host assetlinks.json on the website domain at /.well-known/assetlinks.json (Android) and apple-app-site-association (iOS) with SHA256 fingerprints.\n2. App Scheme: Configure Expo Linking / AndroidManifest intent filters.\n3. Cold Start vs Warm Resume: In cold start, getInitialURL() retrieves the launch deep link; for warm resume, addEventListener('url', callback) catches incoming links.\n4. Navigation: Map URL path /products/:id to the relevant navigator route with fallback to home if ID is invalid.",
        trap: "Only testing when app is already open in background, missing cold-start deep link initialization."
      },
      {
        q: "How do you write a custom native Android module in Java/Kotlin when an Expo library doesn't exist?",
        a: "1. Native Class: Create a class extending ReactContextBaseJavaModule (or TurboModule in New Architecture).\n2. Method Exposure: Decorate methods with @ReactMethod or implement the Codegen Spec interface.\n3. Package Registration: Implement ReactPackage, registering the module in createNativeModules().\n4. Config Plugin: If using Expo, write an Expo Config Plugin (withAndroidPlugin) that modifies build.gradle and MainApplication automatically during prebuild.",
        trap: "Failing to explain how Expo Config Plugins allow continuous usage of Expo EAS without ejecting to bare workflow."
      }
    ]
  }
];

export default function TechnicalQAPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-32">
      <SiteNav activePath="/prep" />

      {/* Header */}
      <header className="pt-32 pb-12 px-6 max-w-4xl mx-auto border-b border-border">
        <Link href="/prep" className="inline-flex items-center text-xs font-mono text-secondary hover:text-accent mb-6 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Mission Control Dashboard
        </Link>
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono text-xs">
            <Code2 className="w-3 h-3 mr-1 inline" /> Technical Playbook
          </Badge>
          <span className="text-secondary text-xs font-mono">35+ Battle-Tested Questions &amp; Answers</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          The Ultimate Mobile &amp; React Native <span className="text-accent">Interview Playbook</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed">
          Comprehensive, deep-dive answers to the exact questions engineering leads and technical architects ask during senior and lead mobile engineering interviews.
        </p>
      </header>

      {/* Main Q&A Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">
        {QA_SECTIONS.map((section, sIdx) => {
          const IconComponent = section.icon;
          return (
            <section key={sIdx} className="space-y-8">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <IconComponent className="w-5 h-5 text-accent" />
                <h2 className="text-2xl font-bold text-primary tracking-tight">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-6">
                {section.items.map((item, itemIdx) => (
                  <Card key={itemIdx} className="p-6 md:p-8 bg-surface/70 border-border space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="text-accent font-mono font-bold text-sm mt-0.5">Q:</span>
                      <h3 className="text-lg font-bold text-primary leading-snug">
                        {item.q}
                      </h3>
                    </div>

                    <div className="pl-6 border-l-2 border-accent/30 space-y-3">
                      <p className="text-secondary text-sm leading-relaxed whitespace-pre-line">
                        {item.a}
                      </p>

                      {item.trap && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-start gap-2 mt-3">
                          <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                          <span>
                            <strong>Avoid this amateur trap:</strong> {item.trap}
                          </span>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Footer Navigation */}
      <footer className="max-w-4xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
        <Link href="/prep/reading/ai">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: AI Masterclass
          </Button>
        </Link>
        <Link href="/prep/reading/behavioral-guide">
          <Button variant="primary" size="sm">
            Next: Personal Story &amp; Behavioral <ArrowLeft className="w-4 h-4 ml-1.5 rotate-180" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
