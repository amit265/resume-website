"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  AlertTriangle,
  Layers,
  Cpu,
  Database,
  Shield,
  Zap,
  Search,
  Check,
  Copy,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Terminal,
  Activity,
  Boxes,
  HelpCircle,
  ExternalLink,
  BookOpen
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const MASTERCLASS_SECTIONS = [
  {
    id: "architecture",
    title: "1. React Native Architecture & Core Internals",
    shortTitle: "Architecture & Internals",
    icon: Cpu,
    count: 7,
    questions: [
      {
        id: "q1",
        number: "Q1",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "Explain the Old Architecture (Bridge, JSON serialization, asynchronous batching, shadow thread) vs the New Architecture.",
        deepDive: `The legacy React Native architecture relied on three isolated environments:
1. The JavaScript Thread (executing Hermes or JavaScriptCore).
2. The Native UI Thread (Android Main Thread / iOS UIKit run loop).
3. The Shadow Thread (computing Yoga flexbox layout nodes).

Communication between JavaScript and Native required serializing all calls into UTF-8 JSON strings and queuing them across an asynchronous, batched C++ Bridge. This model suffered from three structural flaws:
- Serialization Bottleneck: Large data payloads (like 1,000 contact records or high-frequency touch events) consumed significant CPU time serializing to JSON on one end and deserializing on the other.
- Asynchronous Lag: Because bridge calls were non-blocking and queued, synchronous measurement was impossible. If a user scrolled rapidly, the Native UI thread requested new item views, but the JS thread could not return layouts synchronously. The UI thread rendered empty space, resulting in the notorious white flash during fast scrolling.
- Single Channel Congestion: Low-priority data fetches could block high-priority user gesture messages in the same bridge queue.

The New Architecture completely removes the JSON Bridge. It introduces:
1. JSI (JavaScript Interface): An engine-agnostic C++ abstraction layer allowing JavaScript to hold direct C++ memory pointers to Native Host Objects.
2. Fabric: A concurrent C++ rendering pipeline that builds an immutable C++ Shadow Tree and computes layout synchronously on the UI thread when needed.
3. TurboModules: Native modules that load lazily on first access rather than eagerly at cold start.
4. Codegen: A compile-time contract generator that ensures end-to-end type safety across TypeScript, C++, Kotlin, and Swift.`,
        spokenAnswer: `"In the legacy architecture, JavaScript and Native lived on two isolated islands connected by a single asynchronous ferry: the Bridge. Every button press, layout measurement, or data update was serialized into a JSON string, queued up asynchronously, and deserialized on the other side. This caused two fatal bottlenecks: serialization overhead on large data payloads, and asynchronous lag that made synchronous measurement impossible, leading to white flash during high-velocity scrolling.

The New Architecture eliminates the JSON Bridge entirely. It introduces JSI, allowing the JavaScript runtime to hold direct C++ memory references to Native Host Objects. On top of JSI, Fabric renders an immutable C++ shadow tree directly, and TurboModules lazy-loads native code only when accessed. This shifts React Native from asynchronous string message passing to direct, synchronous C++ function calls."`,
        codeSnippet: `// ARCHITECTURE COMPARISON
// Old Architecture (Asynchronous JSON Bridge Queue):
// JS Thread: JSON.stringify({ module: "UIManager", method: "measure", args: [tag] })
//    |===> [ Asynchronous Bridge Queue (Batched, Stringified JSON) ] ===> Native Thread
//    <=== [ Asynchronous Response JSON ] <============================== (White flash during lag)

// New Architecture (JSI Direct Shared Memory):
// JS Thread (Hermes) holds raw C++ memory pointer:
// HostObject pointer: std::shared_ptr<jsi::HostObject>
// Direct Synchronous Call:
const dimensions = global.nativeFabricUIManager.measure(nodeRef);
// -> Synchronously invokes C++ HostObject method without JSON serialization or queue delay!`,
        trap: "Avoid stating that the bridge was slow simply because 'JSON is slow.' The true architectural failure was asynchronous batching: because native layout measurements could not return synchronously to the JS thread, the UI thread had to guess or wait, causing visual blank spaces during rapid scrolling."
      },
      {
        id: "q2",
        number: "Q2",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "What is JSI (JavaScript Interface) and how does it achieve host-to-engine communication without serialization? (Memory pointers, C++ host objects).",
        deepDive: `JSI (JavaScript Interface) is a general-purpose, engine-agnostic C++ abstraction layer that sits between the JavaScript engine (Hermes, V8, or JSC) and the host platform native code.

In the old architecture, the JavaScript engine was a black box embedded in the native app. To execute native logic, you passed string messages. JSI fundamentally changes this by exposing the JS engine's runtime object model directly to C++.

How it works at the memory level:
1. Host Objects: A C++ class implements 'jsi::HostObject'. This allows C++ instances to be injected directly into the JavaScript runtime's global scope ('jsi::Runtime::global()').
2. Raw Memory Pointers: In JavaScript, an exposed native object is not a copy; it is a JavaScript object backed by a C++ smart pointer ('std::shared_ptr<jsi::HostObject>').
3. Direct Synchronous Invocations: When JavaScript calls 'global.MyModule.calculate()', the engine executes the C++ function pointer synchronously on the same thread, passing arguments as 'jsi::Value' references without copying memory.
4. Shared Memory Buffers: JSI supports 'jsi::ArrayBuffer', enabling JavaScript and C++ to read and write directly to the same contiguous byte buffer in RAM. This enables zero-copy camera frame processing and high-speed cryptographic hashing.`,
        spokenAnswer: `"JSI, or JavaScript Interface, is a lightweight C++ API that acts as a universal bridge between any JavaScript engine and native C++ code. In the old system, calling native code required stringifying arguments into JSON and sending an asynchronous packet across threads.

With JSI, we instantiate a C++ HostObject and register it directly onto the JavaScript runtime's global object. When JavaScript invokes a method on this object, the JS engine executes the C++ function pointer synchronously in memory, passing arguments as native C++ jsi::Value references. There is zero serialization, zero JSON parsing, and zero asynchronous queue delay. This allows native methods to return values synchronously to JavaScript, exactly like browser APIs such as window.performance.now()."`,
        codeSnippet: `// C++ JSI HostObject Implementation
#include <jsi/jsi.h>

class DeviceSecurityHostObject : public facebook::jsi::HostObject {
public:
  facebook::jsi::Value get(facebook::jsi::Runtime& runtime, 
                           const facebook::jsi::PropNameID& name) override {
    auto propName = name.utf8(runtime);
    
    if (propName == "isHardwareSecure") {
      return facebook::jsi::Function::createFromHostFunction(
        runtime, name, 0,
        [](facebook::jsi::Runtime& rt, const facebook::jsi::Value&, 
           const facebook::jsi::Value* args, size_t count) -> facebook::jsi::Value {
          // Direct synchronous C++ hardware check
          bool isSecure = CheckAndroidHardwareKeyStore();
          return facebook::jsi::Value(isSecure); // Return boolean synchronously
        }
      );
    }
    return facebook::jsi::Value::undefined();
  }
};

// JavaScript Usage (Zero serialization, synchronous return):
// const isSecure = global.DeviceSecurity.isHardwareSecure();`,
        trap: "Do not confuse JSI with a new JavaScript engine. JSI is not an engine; it is an abstract C++ interface that enables engines like Hermes or V8 to talk directly to native host objects."
      },
      {
        id: "q3",
        number: "Q3",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "How does Fabric work? Explain the C++ Shadow Tree, synchronous layout calculation on the UI thread, and concurrent React integration.",
        deepDive: `Fabric is React Native's modern C++ rendering engine, replacing the legacy UIManager.

The rendering pipeline in Fabric is divided into three distinct phases:
1. Render Phase (Thread-Safe): React reconciles JSX elements into a React Element Tree. Fabric creates corresponding immutable C++ Shadow Nodes ('ShadowNode'). Because shadow nodes are immutable C++ objects, React can clone and mutate branches in parallel without race conditions.
2. Commit Phase (Layout Calculation): Once the shadow tree is constructed, Fabric triggers layout calculation. It executes Yoga flexbox layout directly in C++ on the committing thread. Yoga calculates exact bounding boxes (x, y, width, height) and stores them directly on the shadow nodes.
3. Mount Phase (Atomic Mutation): Fabric computes the difference between the previously mounted shadow tree and the newly committed shadow tree. This diff yields a minimal list of 'TreeMutation' operations. These mutations are dispatched to the Native UI thread and applied atomically to native platform views (Android ViewGroup / iOS UIView).

Why this matters for modern apps:
- Synchronous UI Measurement: Layout operations can be triggered synchronously on the UI thread, eliminating the lag that previously caused visual flicker.
- React 18 Concurrent Mode: Because shadow trees are immutable, Fabric can hold multiple versions of the UI in memory simultaneously. React can start rendering a low-priority list in the background, pause it to process a user tap with zero delay, and resume rendering the list without corrupted view states.`,
        spokenAnswer: `"Fabric is the C++ rendering engine that replaces the legacy UIManager. Instead of sending serial view mutations across the bridge, Fabric builds an immutable C++ Shadow Tree.

When a state change occurs, React generates an element tree, and Fabric creates a new immutable C++ shadow tree clone. Layout calculation with Yoga happens directly in C++ across threads without lock contention. Once computed, Fabric compares the old and new shadow trees to produce a minimal set of tree mutations, which are mounted atomically onto native views on the UI thread.

Because the shadow tree is thread-safe and immutable, Fabric can calculate layouts synchronously on the UI thread to eliminate scrolling lag, and seamlessly integrate with React 18 Concurrent Mode to prioritize user gestures over background list updates."`,
        codeSnippet: `// FABRIC RENDER PIPELINE
// 1. React Element Tree:
//    <View><Text>Balance: $100</Text></View>
//                 |
// 2. Clone Immutable C++ Shadow Tree (Thread-Safe):
//    ShadowNode(View) -> Children: [ ShadowNode(Text) ]
//                 |
// 3. Yoga Flexbox Layout (Executed in C++):
//    Computes exact dimensions: { x: 0, y: 48, w: 390, h: 64 }
//                 |
// 4. Tree Diffing (Previous Shadow Tree vs New Shadow Tree):
//    Calculates minimal mutations: [ UpdateTextOperation("Balance: $100") ]
//                 |
// 5. Mount Phase on Native UI Thread:
//    Applies mutations atomically to Android View / iOS UIView in a single frame tick.`,
        trap: "Believing that Fabric replaces native Android Views or iOS UIViews. Fabric replaces the internal shadow tree and layout dispatch pipeline; the final mounted views on the screen remain native platform views."
      },
      {
        id: "q4",
        number: "Q4",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "What are TurboModules? How does lazy loading differ from the old NativeModules eager registration?",
        deepDive: `In legacy React Native, all native modules (Camera, Geolocation, Bluetooth, Storage) were eagerly registered during application startup.

When the native app launched (in 'MainApplication.onCreate' on Android or 'didFinishLaunchingWithOptions' on iOS), React Native iterated over every registered package and instantiated every native module class. If your app had 50 native modules, 50 native constructors ran on the main thread before the first screen could even render. This created severe cold-start bloat and wasted megabytes of heap memory on modules the user might never trigger during that session.

TurboModules solve this through JSI-powered lazy initialization:
1. Registration without Allocation: At application launch, native modules are not instantiated. Instead, C++ registers a lightweight binding table that maps module names to factory providers.
2. Lazy Property Interception: When JavaScript executes 'TurboModuleRegistry.getEnforcing('NativeStorage')', JSI intercepts the property access.
3. On-Demand Instantiation: The native C++ / Kotlin / Swift module constructor is executed only at that exact millisecond. If a user never opens the Bluetooth screen, the Bluetooth native module is never loaded into RAM.
4. Synchronous Calls: Once instantiated, TurboModules support both synchronous JSI method returns and asynchronous Promises.`,
        spokenAnswer: `"TurboModules are the New Architecture's replacement for legacy NativeModules. In the legacy system, all native modules were eagerly instantiated on app startup. If your app had 50 native plugins, the app launch blocked while all 50 constructors ran, causing high cold-start latency.

TurboModules use lazy initialization powered by JSI. At app launch, native modules are not instantiated; instead, JSI registers a lightweight binding registry. When JavaScript imports and calls a native module for the first time, C++ intercepts the call, instantiates only that specific native module in memory, and returns its JSI host pointer. Unused modules consume zero memory and zero CPU at launch, drastically accelerating Time-to-Interactive."`,
        codeSnippet: `// TypeScript TurboModule Specification (Spec.ts)
import { TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  // Synchronous JSI method
  getBatteryLevelSync(): number;
  
  // Asynchronous Promise method
  authenticateBiometric(promptMessage: string): Promise<boolean>;
}

// Lazy lookup: Module is NOT instantiated until this line executes!
export default TurboModuleRegistry.getEnforcing<Spec>('DeviceSecurity');`,
        trap: "Thinking TurboModules are just an asynchronous Promise wrapper. They are C++ JSI host objects created dynamically upon first property access, supporting both synchronous and asynchronous native calls."
      },
      {
        id: "q5",
        number: "Q5",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "Deep dive into Hermes: Ahead-of-Time (AOT) bytecode compilation, heap segmentation, generational garbage collection (Hades GC), and startup time impact.",
        deepDive: `Hermes is Meta's purpose-built JavaScript engine optimized specifically for mobile constraints where memory, battery, and startup latency are paramount.

Traditional desktop-oriented JS engines (like V8 or JavaScriptCore) are designed for long-running browser sessions: they ship raw JavaScript source code, parse it into an AST, compile it, and use heavy Just-In-Time (JIT) compilers with tiered optimization loops. On mobile devices, this approach burns battery, consumes excessive RAM, and slows down app cold start.

Hermes architectural advantages:
1. Ahead-of-Time (AOT) Bytecode Compilation:
   During the release build (via 'hermesc'), JavaScript code is parsed, optimized, and compiled into Hermes Bytecode (HBC). The APK/IPA ships with pre-compiled bytecode rather than plain text JS. At runtime, Hermes maps the bytecode directly from flash storage into memory using 'mmap'. The engine skips parsing and AST generation entirely, cutting Time-to-Interactive (TTI) by up to 50%.
2. Segmented Heap:
   Hermes does not allocate a single massive contiguous heap block. Instead, it allocates memory in separate 4MB segments. This allows Hermes to return unused virtual memory pages back to the mobile operating system immediately when memory pressure occurs.
3. Hades Concurrent Garbage Collector:
   Traditional mobile collectors pause the JavaScript thread ('Stop the World' pauses) for 15ms to 40ms to mark and sweep objects, causing dropped frames. Hermes uses Hades GC, a generational, mostly concurrent garbage collector. Hades performs the marking phase on a separate background thread concurrently while the JS thread continues executing. JS thread pauses are reduced to sub-millisecond durations, preserving 60fps and 120fps UI smoothness.`,
        spokenAnswer: `"Hermes is built specifically for mobile constraints where cold start time, memory footprint, and APK size trump pure peak JIT throughput. Traditional engines like V8 or JSC ship raw JavaScript strings inside the bundle; when the app boots, the phone's CPU must parse that JS, generate an AST, and compile it to bytecode, which delays Time-to-Interactive.

Hermes performs Ahead-of-Time compilation during the build process using the hermesc compiler. The APK ships with pre-compiled bytecode that Hermes memory-maps directly from disk via mmap, bypassing the parsing phase entirely. For memory management, Hermes uses Hades, a generational GC that performs concurrent background collection without stopping the world, preventing 60fps frame drops during user scrolling."`,
        codeSnippet: `// Hermes Bytecode Inspection & Runtime Verification
// 1. Compile JS to Hermes Bytecode at build time:
// hermesc -emit-binary -out index.android.bundle.hbc index.android.bundle

// 2. Inspect Hermes runtime metrics in production:
if (global.HermesInternal) {
  const sample = global.HermesInternal.getInstrumentedStats();
  console.log("Hermes Total Allocated Bytes:", sample.jsAllocatedBytes);
  console.log("Hermes Heap Size:", sample.jsHeapSize);
  console.log("Hermes GC Num Minor GCs:", sample.numMinorGCs);
  console.log("Hermes GC Num Major GCs (Hades):", sample.numMajorGCs);
}`,
        trap: "Assuming Hermes includes a heavy JIT compiler that makes raw mathematical loops faster than V8. Hermes deliberately omits an aggressive JIT compiler to keep memory consumption low and startup instantaneous; it is an AOT interpreter optimized for rapid startup and low memory footprint."
      },
      {
        id: "q6",
        number: "Q6",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "What is Codegen and why is it mandatory in the New Architecture? (Type safety between C++, TS/Flow, and Obj-C/Java).",
        deepDive: `In cross-platform mobile engineering, type mismatches across language boundaries (e.g., JavaScript passing an undefined value where native Android Kotlin expects a non-null Integer) historically caused silent bugs or fatal native crashes ('NullPointerException' or 'ClassCastException').

Codegen acts as the build-time contract compiler between JavaScript/TypeScript and native code.

How Codegen operates:
1. Single Source of Truth: The developer defines the module or component interface strictly in TypeScript or Flow (e.g. 'NativeDeviceSecuritySpec.ts').
2. Build-Time Generation: During the build phase (Gradle on Android, CocoaPods on iOS), the Codegen CLI parses these spec files.
3. Scaffolding Glue Code: Codegen automatically generates:
   - C++ JSI headers and glue structs ('NativeDeviceSecuritySpecJSI.h').
   - Objective-C++ protocols for iOS.
   - Java/Kotlin abstract classes and interfaces for Android.
4. Enforced Implementation: The native engineer extends the generated base class. If the native method signature does not match the TypeScript specification exactly, the compiler throws an error and halts the build.
5. Zero Runtime Reflection: In the old bridge, React Native used reflection ('@ReactMethod') to inspect methods at runtime. Codegen creates direct static C++ dispatch tables, eliminating runtime reflection overhead entirely.`,
        spokenAnswer: `"Codegen is React Native's static contract compiler that guarantees type safety across the language boundaries of TypeScript, C++, Kotlin, and Swift. In the old bridge, passing an undefined value or an unexpected object shape from JS could cause an unhandled NullPointerException in Java or a crash in Objective-C at runtime.

Codegen inverts this by using TypeScript or Flow spec files as the single source of truth. During Gradle or CocoaPods compilation, Codegen parses these specs and generates C++ JSI structs, Objective-C protocols, and Java abstract classes. The native developer implements the generated interface. If the types do not align exactly, the native build fails immediately. It eliminates an entire class of runtime cross-boundary crashes."`,
        codeSnippet: `// 1. Write the Specification: NativeDeviceSpecs.ts
import { TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  readonly getHardwareId: () => string;
  readonly setSensorsEnabled: (enabled: boolean, sampleRateHz: number) => Promise<boolean>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeDevice');

// 2. Generated C++ Header (Codegen outputs during build):
// class JSI_EXPORT NativeDeviceCxxSpecJSI : public TurboModule {
// protected:
//   NativeDeviceCxxSpecJSI(std::shared_ptr<CallInvoker> jsInvoker);
// public:
//   virtual jsi::String getHardwareId(jsi::Runtime &rt) = 0;
//   virtual jsi::Value setSensorsEnabled(jsi::Runtime &rt, bool enabled, double sampleRateHz) = 0;
// };`,
        trap: "Believing Codegen runs dynamically at runtime. Codegen runs strictly during the build pipeline (via Gradle or CocoaPods); it does not add any overhead to the app runtime."
      },
      {
        id: "q7",
        number: "Q7",
        category: "Architecture & Internals",
        difficulty: "Principal / Staff",
        question: "Explain the threading model in React Native (UI Main Thread, JS Thread, Shadow Thread, Native Background Threads).",
        deepDive: `React Native applications operate across four primary threading domains:

1. Native UI Main Thread (Platform Thread):
   - Android: Android Main Looper. iOS: UIKit Main RunLoop.
   - Responsibilities: Renders native views, dispatches touch events to the gesture system, handles platform lifecycle callbacks, and synchronizes with hardware display refreshes (60Hz / 120Hz via Android Choreographer and iOS CADisplayLink).
   - Golden Rule: Never block this thread. Any execution longer than 16.6ms causes dropped frames (jank), and blocks longer than 5s trigger an Android ANR or iOS Watchdog kill.

2. JavaScript Thread (Hermes Runtime):
   - Executes the Hermes engine, React component reconciliation, hooks, custom state management (Zustand, Redux), business logic, and API callbacks.
   - Operates on a standard event loop with Microtask (Promise) and Macrotask (setTimeout) queues.

3. Layout / Shadow Thread (Fabric C++ Thread Pool):
   - In the legacy architecture, this was a dedicated single Shadow Thread running Yoga layout calculations.
   - In Fabric, layout calculation is managed by a thread-safe C++ pool that can execute layout work concurrently or synchronously on the UI thread when required for immediate frame synchronization.

4. Native Background Worker Threads:
   - Dedicated thread pools (Android 'ExecutorService', iOS 'DispatchQueue.global()') managed by native modules for heavy I/O: disk reads, SQLite queries, image decompression, network streaming, and audio playback.`,
        spokenAnswer: `"React Native separates concerns across four distinct threading domains. First is the Native UI Main Thread, which handles platform rendering, gesture detection, and screen compositing at 60 or 120 hertz. Second is the JavaScript Thread, which runs Hermes, React component lifecycles, state updates, and network handlers. Third is the Layout Thread, historically the Shadow Thread, now a thread-safe C++ pool in Fabric running Yoga flexbox calculations. Fourth are Native Background Worker Threads, where heavy tasks like image decoding, disk I/O, and network streaming execute without blocking either the JS or UI threads.

When a senior engineer optimizes an app, our primary objective is thread decoupling: offloading gestures and animations to the UI thread via Reanimated worklets, and offloading heavy computational tasks to native worker threads."`,
        codeSnippet: `// THREAD COORDINATION PATTERN
import { InteractionManager } from 'react-native';

// Defer heavy computation until UI transitions and gestures complete
const onScreenEntered = () => {
  // 1. UI Thread executes navigation animation smoothly at 60/120fps
  
  // 2. Queue heavy data processing to run ONLY after interactions finish
  const interactionPromise = InteractionManager.runAfterInteractions(() => {
    // Runs on JS Thread without dropping navigation frames
    processMassiveLocalDataset();
  });
  
  return () => interactionPromise.cancel();
};`,
        trap: "Assuming React Native runs everything in a single thread like a standard web browser. It is inherently a multi-threaded system with distinct native and JavaScript thread boundaries."
      }
    ]
  },
  {
    id: "performance",
    title: "2. Performance, Virtualization & 60fps Rendering",
    shortTitle: "60fps Performance",
    icon: Zap,
    count: 6,
    questions: [
      {
        id: "q8",
        number: "Q8",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "Why does FlatList lag with 1000+ items and how do you tune windowSize, maxToRenderPerBatch, updateCellsBatchingPeriod, and initialNumToRender?",
        deepDive: `FlatList virtualizes long lists by maintaining a render window around the active viewport and unmounting off-screen components into empty spacer views.

Why FlatList lags with large datasets (1000+ items):
1. Mount and Destroy Overhead: When scrolling rapidly, FlatList continuously unmounts off-screen components and instantiates brand new React element trees and native views.
2. Dynamic Layout Measurement: Without 'getItemLayout', FlatList must asynchronously measure each cell's height after rendering before it knows where to position following items, causing layout thrashing.
3. Bridge / JS Queue Congestion: The scroll position updates trigger state changes on the JS thread, which computes new render windows and dispatches view creations back to the UI thread. If scroll velocity outpaces JS throughput, the list renders blank space.

Key Tuning Parameters:
- 'initialNumToRender': The exact number of items required to fill the initial screen fold (e.g. 6 to 8). Prevents mounting invisible items at cold start.
- 'windowSize': Multiplier of viewport height kept rendered in memory (default is 21 = 10 screens above, 1 visible, 10 below). Reducing this to 5 or 7 drastically cuts memory usage and unmount latency.
- 'maxToRenderPerBatch': Maximum number of items rendered per batch as user scrolls (default is 10). Lowering to 5 ensures each batch completes within a single 16.6ms frame budget.
- 'updateCellsBatchingPeriod': Milliseconds between batch renders (default is 50ms). Setting to 50-100ms prevents the JS thread from being starved by continuous list updates.
- 'getItemLayout': Bypasses dynamic layout measurement by providing fixed offset and length, eliminating dynamic Yoga measurement entirely.`,
        spokenAnswer: `"FlatList virtualization works by maintaining a render window around the visible viewport and unmounting off-screen components into empty spacer views. With 1000 items, rapid scrolling causes blank white areas because the JS thread cannot mount new React components and dispatch view instructions fast enough to outpace the native scroll velocity.

To fix this, I tune four critical parameters: First, provide getItemLayout for fixed-height cells, which eliminates all dynamic layout measurements. Second, reduce windowSize from the default 21 viewports down to 5 or 7, which slashes memory by over 60%. Third, calibrate maxToRenderPerBatch to 5-8 items so each render slice completes within a single 16 millisecond frame budget. Fourth, set initialNumToRender to match the exact visible fold so cold mount time is instantaneous."`,
        codeSnippet: `// Production-Tuned FlatList
const ITEM_HEIGHT = 72;

const getItemLayout = (data, index) => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index,
});

export const OptimizedList = ({ items }) => (
  <FlatList
    data={items}
    keyExtractor={(item) => item.id}
    renderItem={({ item }) => <MemoizedListItem item={item} />}
    getItemLayout={getItemLayout}
    initialNumToRender={8}
    maxToRenderPerBatch={6}
    windowSize={5}
    updateCellsBatchingPeriod={50}
    removeClippedSubviews={Platform.OS === 'android'}
  />
);`,
        trap: "Increasing 'windowSize' to 100 to prevent blank spots. While this temporarily hides blank cells, it inflates memory usage exponentially and causes Out-Of-Memory (OOM) crashes on low-end Android devices."
      },
      {
        id: "q9",
        number: "Q9",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "FlatList vs FlashList: How does FlashList achieve 60fps through cell recycling instead of unmounting/mounting DOM/native nodes?",
        deepDive: `FlatList uses a virtualization model where components leaving the render window are completely unmounted and destroyed, and new components entering the window are created from scratch.

Creating native view hierarchies ('android.view.ViewGroup', 'UIView') is computationally expensive on mobile CPUs. It triggers layout passes, allocations, and eventual garbage collection churn.

Shopify FlashList solves this by adopting Native Cell Recycling, modeled directly after Android's 'RecyclerView' and iOS's 'UICollectionView':
1. Fixed View Pool: FlashList allocates only enough native view cells to cover the visible viewport plus a small buffer (e.g. 10 to 12 cells).
2. View Recycling: When an item scrolls off the top of the screen, FlashList does NOT unmount its native view. Instead, it detaches the cell, translates its position to the bottom of the list, and re-renders it with the new item's props.
3. Zero Native Allocations during Scroll: Because the exact same native views are recycled continuously, native view allocations drop to near zero during scroll. Native view hierarchy mutations drop by up to 80%.
4. 'estimatedItemSize': FlashList uses this initial estimate to build the virtual canvas, adjusting positions smoothly as items render.`,
        spokenAnswer: `"The fundamental difference between FlatList and Shopify FlashList is view recycling versus view destruction. FlatList acts like a web virtualizer: it mounts native views as they enter the window and completely unmounts and destroys them as they leave. That constant allocation and garbage collection of native views causes frame drops.

FlashList ports Android's RecyclerView architecture to React Native. It creates a small, fixed pool of native view instances. As an item scrolls out of view, FlashList takes that existing native view, translates its position to the bottom, and re-renders it with the new item's props. By recycling native views instead of allocating new ones, FlashList maintains locked 60 or 120 frames per second, reduces CPU utilization by up to 80%, and eliminates memory churn."`,
        codeSnippet: `import { FlashList } from "@shopify/flash-list";

export const HighVelocityFeed = ({ posts }) => {
  return (
    <FlashList
      data={posts}
      renderItem={({ item }) => <PostCard post={item} />}
      estimatedItemSize={240}
      // Categorize cell types for heterogeneous lists:
      getItemType={(item) => item.type}
      keyExtractor={(item) => item.id}
    />
  );
};`,
        trap: "Failing to reset internal component state in FlashList cells. Because the component instance is recycled rather than unmounted, unhandled local state from the previous item will leak into the new item if not synced via props or useEffect."
      },
      {
        id: "q10",
        number: "Q10",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "What causes JS Thread Starvation, how do you diagnose dropped frames, and how do you use InteractionManager or requestAnimationFrame?",
        deepDive: `The JavaScript thread runs a single-threaded event loop. For a 60fps display, each frame must complete within 16.6ms; for a 120fps display (Apple ProMotion), each frame must complete within 8.3ms.

If any synchronous task on the JS thread takes longer than this budget, the thread cannot process pending touch events, state updates, or animation ticks. This is JS Thread Starvation.

Common causes:
1. Parsing massive JSON responses (e.g. 5MB of raw API data).
2. Heavy synchronous array computations (filtering or sorting 10,000 items).
3. Cascading re-renders caused by unmemoized root state updates.
4. Cryptographic operations or complex regular expressions.

Diagnosis:
- In-App Performance Monitor: Displays UI FPS alongside JS FPS. If UI FPS is 60 but JS FPS drops to 15, the problem is JS thread starvation.
- Hermes CPU Profiling: Capture a profile via Chrome DevTools and inspect the flame chart for long-running synchronous functions.

Remediation:
- 'InteractionManager.runAfterInteractions()': Defers non-critical execution until active native gestures or screen transitions finish.
- 'requestAnimationFrame()': Breaks long computational loops into smaller chunks processed across consecutive frames.`,
        spokenAnswer: `"JS thread starvation occurs when a synchronous JavaScript task executes longer than the 16.6-millisecond frame deadline, preventing the engine from handling user inputs, navigation transitions, or state dispatches. We diagnose this by opening the in-app Performance Monitor to observe the JS FPS drop while UI FPS remains stable, or by capturing a Hermes CPU profile to inspect the flame graph for long-running functions.

To resolve starvation, we defer non-essential computations using InteractionManager.runAfterInteractions, which waits until touch gestures and screen navigation animations finish before executing. For CPU-bound tasks like processing large offline datasets, we either chunk the work across frames using requestAnimationFrame, or offload it entirely to a native background thread or WebWorker."`,
        codeSnippet: `// Chunked Computation across Frames to Prevent Starvation
function processLargeDatasetInChunks(items, onComplete) {
  let index = 0;
  const CHUNK_SIZE = 100;

  function processChunk() {
    const end = Math.min(index + CHUNK_SIZE, items.length);
    for (; index < end; index++) {
      transformRecord(items[index]);
    }

    if (index < items.length) {
      // Yield execution back to the event loop, resume on next frame
      requestAnimationFrame(processChunk);
    } else {
      onComplete();
    }
  }

  requestAnimationFrame(processChunk);
}`,
        trap: "Using 'setTimeout(fn, 0)' instead of 'InteractionManager.runAfterInteractions()'. setTimeout(0) only defers to the next macrotask tick, which will still execute during an active screen transition and cause visual stutter."
      },
      {
        id: "q11",
        number: "Q11",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "Explain React Reanimated worklets: how do animations run at 120Hz on the UI thread without crossing the JS thread?",
        deepDive: `In standard React Native 'Animated', animations configured with 'useNativeDriver: false' must send updated style values across the bridge every single frame. If the JS thread blocks for even 20ms, the animation stutters. While 'useNativeDriver: true' offloads basic transforms to native code, it cannot handle dynamic gesture math or layout styles.

React Reanimated solves this via Worklets:
1. What is a Worklet? A small JavaScript function marked with the directive ''worklet';'.
2. Secondary UI Runtime: Reanimated instantiates a secondary JavaScript runtime hosted directly on the Native UI Main Thread.
3. Babel Plugin Extraction: During build time, the Reanimated Babel plugin extracts worklet functions and compiles them so they can be transferred to the UI runtime.
4. Shared Values ('useSharedValue'): A SharedValue is a thread-safe memory container accessible by both the JS runtime and the UI runtime via JSI.
5. 120Hz Synchronous Execution: Gesture events from 'react-native-gesture-handler' are captured natively on the UI thread and fed directly into the worklet. The worklet executes synchronously on the UI runtime inside the platform display refresh loop (CADisplayLink / Choreographer) at 120Hz, mutating native view styles directly without crossing threads.`,
        spokenAnswer: `"React Reanimated achieves locked 120Hz animations by running JavaScript functions directly on the Native UI Thread. In traditional React Native, animation math runs on the JS thread, which means any background API call or heavy render drops frames.

Reanimated introduces Worklets, which are small JavaScript functions annotated with the 'worklet' directive. During compilation, the Reanimated Babel plugin extracts these functions. At runtime, Reanimated initializes a secondary JavaScript runtime hosted directly on the UI Main Thread. When a user pans or swipes, Gesture Handler intercepts touch events natively on the UI thread and updates a SharedValue. The worklet executes on the UI runtime synchronously on every display tick, modifying native view properties via JSI. The main JS thread is never touched, so animations remain silky smooth even if the JS thread is completely blocked."`,
        codeSnippet: `import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';

export function SwipeableCard() {
  const translateX = useSharedValue(0);

  // Gesture runs entirely on the Native UI Thread
  const panGesture = Gesture.Pan()
    .onChange((event) => {
      'worklet';
      translateX.value += event.changeX;
    })
    .onEnd(() => {
      'worklet';
      translateX.value = withSpring(0, { damping: 15 });
    });

  // Animated style updates directly on the UI thread
  const animatedStyle = useAnimatedStyle(() => {
    'worklet';
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[styles.card, animatedStyle]} />
    </GestureDetector>
  );
}`,
        trap: "Attempting to access non-worklet JavaScript variables or trigger React state updates inside a worklet without using 'runOnJS()'. To communicate back to React state, you must explicitly invoke 'runOnJS(callback)(args)'."
      },
      {
        id: "q12",
        number: "Q12",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "Inline objects, anonymous functions, and hook dependencies: when does useCallback / useMemo actually help vs when does it hurt performance?",
        deepDive: `Every hook call ('useMemo', 'useCallback') comes with a concrete runtime cost:
1. Allocating an array in memory for the dependency list on every render.
2. Iterating through the dependency array and executing 'Object.is' reference equality checks.
3. Holding closure references in memory, preventing garbage collection.

When useCallback / useMemo actually HELPS:
- Passing callbacks or objects to child components wrapped in 'React.memo'. If the child is memoized, a stable reference prevents an entire sub-tree re-render.
- Passing objects or functions into the dependency array of other hooks (e.g. 'useEffect'). A stable reference prevents infinite or unintended effect triggers.
- Genuinely expensive computational operations: sorting 5,000 array items, complex regex parsing, or heavy mathematical aggregations.

When useCallback / useMemo HURTS performance:
- Wrapping cheap inline computations (e.g. 'useMemo(() => a + b, [a, b])'). The dependency array allocation and comparison takes more CPU time than the simple addition.
- Passing memoized callbacks to standard platform primitives like '<TouchableOpacity onPress={...}>' or '<View>'. Native primitives do NOT perform shallow prop equality comparisons; they always re-render. The memoization is completely wasted overhead.`,
        spokenAnswer: `"A common pitfall is cargo-culting useCallback and useMemo everywhere. Every hook has a cost: it allocates memory for the dependency array and runs reference equality checks on every render pass.

useCallback only provides performance value in two specific scenarios: first, when the callback is passed as a prop to a child component that is wrapped in React.memo; second, when the callback is passed into the dependency array of another hook like useEffect. If you pass a useCallback to a standard primitive like TouchableOpacity or View, it provides zero performance benefit because native primitives do not shallow-compare props. Similarly, useMemo should only be reserved for computationally expensive operations like filtering or sorting large datasets, not for basic string concatenation or object literals."`,
        codeSnippet: `// BAD: Wasteful memoization on native primitives
const BadComponent = ({ count }) => {
  // Unnecessary: TouchableOpacity does not shallow-compare props!
  const handlePress = useCallback(() => console.log('Tapped'), []);
  return <TouchableOpacity onPress={handlePress}><Text>{count}</Text></TouchableOpacity>;
};

// GOOD: Necessary memoization preventing deep re-render
const ExpensiveChild = React.memo(({ onSelect, data }) => {
  // Heavy 500-node component tree
  return <View>...</View>;
});

const GoodParent = ({ items }) => {
  // Prevents ExpensiveChild from re-rendering when other state changes
  const handleSelect = useCallback((id) => sendSelection(id), []);
  const processedData = useMemo(() => items.filter(i => i.active), [items]);

  return <ExpensiveChild onSelect={handleSelect} data={processedData} />;
};`,
        trap: "Wrapping a callback in 'useCallback' but forgetting to wrap the child component in 'React.memo'. The child will re-render regardless, making the useCallback completely useless while wasting CPU cycles on dependency array comparisons."
      },
      {
        id: "q13",
        number: "Q13",
        category: "60fps Performance",
        difficulty: "Principal / Staff",
        question: "Image rendering performance: Image caching strategies, disk vs memory cache, fast-image, and handling large bitmaps without OOM (Out Of Memory) crashes.",
        deepDive: `On mobile platforms, image memory consumption is determined by pixel dimensions, NOT file size:
'Memory = Width * Height * 4 bytes (for RGBA_8888 bitmap format)'

Consider a 12-megapixel photo taken with a smartphone camera (4000x3000 pixels). Even if compressed to a 1.5MB JPEG on disk, when decoded into memory for rendering, it consumes:
'4000 * 3000 * 4 = 48,000,000 bytes = 48 MB of RAM'

Rendering just 5 such unscaled photos in a list will instantly consume 240MB of native RAM, causing the operating system to terminate the app with an Out-Of-Memory (OOM) crash on lower-tier Android devices.

Production Image Optimization Architecture:
1. Downsampling at Decode Time: Modern image libraries ('expo-image', 'react-native-fast-image') decode the image file at the exact display dimensions of the container (e.g. 100x100 for an avatar), consuming 40KB of RAM instead of 48MB.
2. Two-Tier Caching Architecture:
   - Tier 1: In-Memory LRU Cache. Keeps decoded bitmaps in RAM for instant, flicker-free display during scroll.
   - Tier 2: Persistent Disk Cache. Stores compressed image files on flash storage, bypassing network requests on subsequent launches.
3. Progressive Loading with Blurhash: Displays a tiny base64 placeholder string while the full image streams in the background.`,
        spokenAnswer: `"Image rendering is the most common cause of mobile Out-Of-Memory crashes. Candidates often forget that a 2MB compressed JPEG expands in RAM to width times height times 4 bytes for RGBA bitmap decoding. A single 4K photo will consume 48 megabytes of native heap memory. If you render a list of 10 un-downsampled photos, the app will crash immediately with an OOM exception.

To architect robust image performance, we use expo-image or react-native-fast-image. Under the hood, they use native engines like Glide and SDWebImage. They implement downsampling at decode time, meaning a 4000-pixel photo displayed in a 100-pixel avatar thumbnail is decoded directly into a 100x100 bitmap, consuming only 40 kilobytes instead of 48 megabytes. They also provide dual-tier LRU memory and disk caching with priority queues."`,
        codeSnippet: `import { Image } from 'expo-image';

export const OptimizedAvatar = ({ uri, size = 80 }) => {
  return (
    <Image
      source={{ uri }}
      style={{ width: size, height: size, borderRadius: size / 2 }}
      // Downsamples image at decode time to exact dimensions:
      recyclingKey={uri}
      contentFit="cover"
      transition={200}
      placeholder="|rF?hV%2WCj[ayj[a|j[az_NaeWBr?j[j[ayayaz"
      cachePolicy="memory-disk"
      priority="high"
    />
  );
};`,
        trap: "Relying on CSS style resizing ('style={{ width: 50, height: 50 }}') to reduce memory on the standard React Native '<Image>' component. Without native downsampling, the full 48MB bitmap is still decoded into memory, then scaled down on the GPU, wasting dozens of megabytes of RAM."
      }
    ]
  },
  {
    id: "memory",
    title: "3. Memory Leaks, Native Profiling & Debugging",
    shortTitle: "Memory & Profiling",
    icon: AlertTriangle,
    count: 6,
    questions: [
      {
        id: "q14",
        number: "Q14",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "How do you identify and debug memory leaks in React Native using Xcode Instruments (Leaks, Allocations) and Android Studio Memory Profiler?",
        deepDive: `Memory leaks occur when objects that are no longer visually needed remain reachable from a garbage collection root or retain cycle.

Debugging on iOS with Xcode Instruments:
1. Allocations & Leaks Templates: Profile a Release build with debug symbols enabled.
2. Generation Analysis (Mark Generation):
   - Set an initial baseline before navigating to a screen.
   - Navigate to the screen, interact with it, and pop back to the previous screen.
   - Click 'Mark Generation'. Repeat this cycle 5 times.
   - Any objects whose count continuously grows across generations without deallocating are confirmed leaks.
3. Call Tree & Malloc Stack Trace: Inspect the allocation backtrace to pinpoint the exact C++, Objective-C, or Swift pointer retaining the instance.

Debugging on Android with Android Studio Memory Profiler:
1. Record Native & Java Allocations: Attach profiler to your application process.
2. Trigger Garbage Collection: Click the trash can icon to force a JVM garbage collection pass.
3. Capture Heap Dump (HPROF):
   - Filter by your app's package name.
   - Sort by 'Retained Size' (total memory freed if this object is collected).
   - Inspect the 'References Tree' to find leaked Activity or View instances held by static singletons or background handlers.`,
        spokenAnswer: `"To debug memory leaks in React Native, we look at both native heap allocations and JS heap objects. On iOS, we use Xcode Instruments with the Allocations and Leaks templates. I use Generation Analysis: I mark a generation baseline, push the suspect screen, pop the screen, and mark a new generation. By repeating this loop 5 times, any objects whose generation count continuously grows are confirmed leaks. We inspect the Malloc Stack Trace to find the exact retaining reference.

On Android, I use the Android Studio Memory Profiler: I navigate through the app, trigger a manual garbage collection, and capture an HPROF heap dump. We filter for our app package and sort by Retained Size, looking specifically for leaked Activity references or native view groups held by static handlers or background threads."`,
        codeSnippet: `// Memory Profiling Generation Loop Script
// Workflow to isolate leaking screens:
// Step 1: Open app to Dashboard -> Click "Mark Generation" (Gen A)
// Step 2: Push "ChatScreen" -> Send message -> Pop back to Dashboard
// Step 3: Click "Mark Generation" (Gen B)
// Step 4: Repeat 5 times.
// Inspect Delta: If ChatViewModel, ViewGroups, or Hermes closures
// persist in Gen B through F, expand the Retaining References tree.`,
        trap: "Profiling memory in React Native's Debug mode with Chrome DevTools debugger attached. When remote debugging is active, JavaScript executes inside Chrome on your laptop, not on the mobile device, invalidating all memory, CPU, and thread profiling."
      },
      {
        id: "q15",
        number: "Q15",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "What are the common causes of JS memory leaks in React Native? (Dangling event listeners, interval timers, retain cycles in closures, global singleton stores).",
        deepDive: `JavaScript memory management relies on mark-and-sweep reachability from GC roots (the global object, active call stack, DOM/host root). In React Native, leaks occur when unmounted component state or closures remain reachable from a GC root:

1. Dangling Event Listeners:
   Subscribing to 'AppState', 'Dimensions', 'NetInfo', or native event emitters inside 'useEffect' without returning a cleanup function. The global native emitter holds a strong reference to the listener callback, which retains the entire component closure.
2. Active Timers & Intervals:
   'setInterval' or 'setTimeout' instances that are not cancelled on unmount. The JavaScript timer host table holds the callback function, which retains all component state and props.
3. Unbounded Global Stores:
   Appending data to global stores (Zustand, Redux) without an eviction policy (e.g. accumulating every visited item or log entry indefinitely).
4. Stale Closures with Retained Scope:
   Long-running closures retaining large objects or arrays, preventing garbage collection even when only a single primitive value is needed.`,
        spokenAnswer: `"In React Native, JavaScript memory leaks are almost always caused by root reachability: an object that is no longer visually needed is still referenced by a long-lived GC root. The most common cause is dangling event listeners, such as adding an AppState or NetInfo listener inside a useEffect and failing to return the cleanup function.

The second cause is setInterval or setTimeout timers that continue running in the background, keeping the entire component closure, including state and props, alive in memory. The third cause is unbounded global stores, like appending search history or cached API responses to a global Zustand or Redux store without an LRU eviction cap. The fix is strict hook hygiene: always return cleanups for listeners, clear timers, and enforce bounded caches."`,
        codeSnippet: `// BAD: Leaks memory on every mount/unmount cycle
function LeakyComponent() {
  useEffect(() => {
    // Leaks: AppState listener never removed!
    AppState.addEventListener('change', handleAppStateChange);

    // Leaks: Interval runs forever in background!
    setInterval(() => syncTelemetry(), 5000);
  }, []);
  return <View />;
}

// GOOD: Fully cleaned up lifecycle
function CleanComponent() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    const timerId = setInterval(() => syncTelemetry(), 5000);

    return () => {
      subscription.remove();
      clearInterval(timerId);
    };
  }, []);
  return <View />;
}`,
        trap: "Assuming setting an object to 'null' inside a function frees memory when an active timer or global event listener is still holding a reference to that function's closure."
      },
      {
        id: "q16",
        number: "Q16",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "How do native retain cycles happen between C++ JSI host objects and JavaScript closures?",
        deepDive: `In the New Architecture, JSI allows JavaScript objects to hold references to C++ 'jsi::HostObject' instances via smart pointers ('std::shared_ptr<jsi::HostObject>'), and vice versa: C++ host objects can store 'jsi::Value' or 'jsi::Function' references to JavaScript callbacks.

How the cross-runtime retain cycle forms:
1. In JavaScript, a component creates a native host object instance:
   'const player = new NativeVideoPlayer();'
   (JavaScript holds a reference to the C++ HostObject via JSI).
2. The C++ HostObject stores a persistent 'jsi::Function' callback representing a progress listener:
   'player.onProgress = () => { setProgress(player.getCurrentTime()); };'
   (C++ holds a strong reference to the JavaScript callback function).
3. The JavaScript callback function closes over the 'player' instance or its parent component.

The Deadly Trap:
The Hermes garbage collector cannot collect the JavaScript closure because C++ holds a strong reference to it. Simultaneously, C++ cannot deallocate the HostObject because the JavaScript engine holds a reference to it. Neither the Hermes GC nor the C++ smart pointer reference counter can break this cycle across the runtime boundary.

Solution:
- Use 'jsi::WeakObject' in C++ to avoid holding strong references to JavaScript objects.
- Enforce explicit lifecycle teardown methods (e.g. 'player.dispose()') called during component unmount to release native function references.`,
        spokenAnswer: `"A cross-runtime retain cycle between JSI C++ host objects and JavaScript closures is one of the nastiest memory leaks in the New Architecture. It happens when a JavaScript object holds a reference to a C++ HostObject, and that C++ HostObject holds a strong jsi::Value reference to a JavaScript callback function that closes over the original JS object.

The Hermes garbage collector cannot reclaim the JavaScript closure because C++ owns it with a strong reference. Simultaneously, C++ cannot delete the HostObject because JavaScript holds a reference to it. The garbage collector and the C++ reference counter are blind to each other's cycles across the runtime boundary. To prevent this, C++ must either use weak references via jsi::WeakObject, or the module must provide an explicit teardown method that releases the native function reference when the component unmounts."`,
        codeSnippet: `// C++ JSI Teardown Pattern to Break Cross-Runtime Cycles
class VideoPlayerHostObject : public facebook::jsi::HostObject {
private:
  // Dangerous: std::unique_ptr<facebook::jsi::Function> strongCallback_;
  // Safe: Use explicit release pattern
  std::shared_ptr<facebook::jsi::Function> jsCallback_;

public:
  void setListener(facebook::jsi::Function callback) {
    jsCallback_ = std::make_shared<facebook::jsi::Function>(std::move(callback));
  }

  // Explicit teardown breaks the cross-runtime retain cycle
  void dispose() {
    jsCallback_.reset(); // Releases C++ reference to the JS function
  }
};`,
        trap: "Assuming that standard JavaScript garbage collection will detect and collect circular references that cross the native C++ JSI runtime boundary. It cannot trace references held natively in the C++ heap."
      },
      {
        id: "q17",
        number: "Q17",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "How to debug an ANR (Application Not Responding) crash on Android and a watchdog timeout crash on iOS.",
        deepDive: `Both Android ANR and iOS Watchdog crashes represent the same underlying issue: the platform's Native UI Main Thread was blocked for longer than the operating system allows.

Android ANR (Application Not Responding):
- Trigger: The Main Looper is blocked for >5 seconds during an input event, or >10-20 seconds in a BroadcastReceiver or Service.
- Diagnostics: The Android OS generates a stack dump in '/data/anr/traces.txt'.
  1. Pull trace via ADB: 'adb pull /data/anr/traces.txt'.
  2. Inspect the 'main' thread: look for status 'BLOCKED', 'WAITING', or executing synchronous disk/network I/O.
  3. Look for lock contention: check if the main thread is waiting for a lock held by a background worker thread.

iOS Watchdog Timeout (Crash Code '0x8badf00d' - 'ate bad food'):
- Trigger: The main thread fails to respond to system events within the watchdog window (typically >10-20s during launch, resume, or termination).
- Diagnostics: Inspect the crash report generated in Xcode Organizer or Sentry.
  1. Look for Exception Code: '0x8badf00d'.
  2. Examine Thread 0 (Main Thread): identify the synchronous blocking system call (e.g. synchronous SQLite read, un-deferred biometric lock, or heavy file write).`,
        spokenAnswer: `"An Android ANR and an iOS Watchdog 0x8badf00d crash represent the same fundamental failure: the platform's Main UI Thread was frozen for too long, 5 seconds on Android, or 10 to 20 seconds during launch or resume on iOS.

To debug an Android ANR, I inspect the system trace log via adb pull /data/anr/traces.txt or the Google Play Vitals dashboard. We examine the main thread's stack trace to see if it was stuck waiting on a synchronized lock, performing disk I/O, or running a heavy synchronous JSI native module call.

On iOS, we inspect the .ips crash log for exception code 0x8badf00d. We check Thread 0 in Xcode to identify the synchronous blocking call. The universal resolution is moving all disk I/O, database queries, and crypto operations off the Main Thread onto native background dispatch queues."`,
        codeSnippet: `// Thread Dispatching to Prevent Main Thread Blocking
// Kotlin (Android): Offload heavy operations from Main Thread to IO Dispatcher
suspend fun executeHeavyDiskTask() = withContext(Dispatchers.IO) {
    // Runs safely on background thread pool, preventing ANR!
    database.exportBackupToFile()
}

// Swift (iOS): Offload from Main Queue to Global Background Queue
DispatchQueue.global(qos: .background).async {
    // Runs off main run loop, preventing 0x8badf00d Watchdog kill!
    let data = try? Data(contentsOf: massiveFileURL)
    DispatchQueue.main.async {
        self.updateUIWithData(data)
    }
}`,
        trap: "Thinking an ANR is caused by a slow JavaScript network request. A slow network request made via 'fetch()' runs asynchronously on a native background thread; an ANR only happens when the platform's Native Main Thread is synchronously blocked."
      },
      {
        id: "q18",
        number: "Q18",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "Hermes memory profiling: How to capture and analyze a Hermes heap snapshot via Chrome DevTools.",
        deepDive: `Hermes includes dedicated heap profiling support to inspect memory allocations inside the JavaScript runtime.

Capturing a Heap Snapshot:
1. Connect Device: Connect the physical Android device or iOS simulator via USB and verify port forwarding ('adb reverse tcp:8081 tcp:8081').
2. Launch DevTools: Open Chrome and navigate to 'chrome://inspect', selecting the Hermes React Native target.
3. Baseline Snapshot: Navigate to the "Memory" tab, select "Take heap snapshot", and click "Take snapshot" to capture baseline memory (Snapshot 1).
4. Execute Workflow: Exercise the user flow suspected of leaking (e.g. opening a chat screen with 200 messages, then navigating back).
5. Second Snapshot: Take Snapshot 2.
6. Comparison View:
   - Switch the perspective from "Summary" to "Comparison".
   - Sort by "# Delta" and "Size Delta".
   - Look for constructors that failed to return to zero: 'Closure', 'Array', 'Object', or custom classes.
   - Expand the Retainer Tree to identify the GC root holding the reference.`,
        spokenAnswer: `"To profile memory inside the JavaScript engine itself, we take Hermes Heap Snapshots using Chrome DevTools. By connecting the device and navigating to chrome://inspect, we access the Hermes runtime inspector. Under the Memory tab, I capture a baseline heap snapshot, perform the user flow, like navigating into a heavy chart view and leaving, and then capture a second snapshot.

Switching to the Comparison view shows us the exact allocation delta. If we see hundreds of Detached View closures, uncollected Promise handlers, or ballooning arrays that didn't return to zero after navigation, we expand the Retainer Tree. This reveals the root reference, such as a module-level singleton array or an active timer, that is preventing the garbage collector from freeing the memory."`,
        codeSnippet: `// Programmatic Hermes Heap Profiling
// Enable in debug builds or staging environments:
if (global.HermesInternal) {
  // Capture current memory footprint
  const stats = global.HermesInternal.getInstrumentedStats();
  console.log("Hermes Allocated Memory (MB):", stats.jsAllocatedBytes / (1024 * 1024));
  
  // Force a full garbage collection pass before taking snapshots
  if (global.gc) {
    global.gc();
  }
}`,
        trap: "Analyzing heap snapshots without forcing Garbage Collection first. Always trigger garbage collection before capturing a snapshot, otherwise you will spend time investigating uncollected objects that are simply waiting for the next natural GC cycle."
      },
      {
        id: "q19",
        number: "Q19",
        category: "Memory & Profiling",
        difficulty: "Principal / Staff",
        question: "Managing background tasks: Headless JS on Android, background fetch / work manager, and iOS Background App Refresh limitations.",
        deepDive: `Mobile operating systems severely restrict background execution to conserve battery and system memory:

Android Background Architecture:
- Headless JS: A mechanism to execute JavaScript tasks while the app is in the background or killed. When a background event occurs (FCM silent push, geofence trigger), Android starts a 'HeadlessJsTaskService'. It spins up a headless Hermes engine, executes a registered JS task, and terminates.
- WorkManager: The platform standard for deferrable, guaranteed background work. Enforces a hard minimum periodic interval of 15 minutes and respects system Doze Mode battery optimizations.

iOS Background Execution Limits:
- No Continuous Background JS: iOS does not allow continuous background execution for general apps.
- Background Tasks Framework: Uses 'BGAppRefreshTask' and 'BGProcessingTask'. The operating system, NOT your app, decides when and if tasks execute based on battery level, charging state, and machine-learning predictions of user habits.
- Strict 30-Second Window: When iOS wakes your app for a background refresh, you have a maximum of roughly 30 seconds to complete the task and call 'setTaskCompleted(success: true)'. If you exceed this window, the watchdog terminates the process.`,
        spokenAnswer: `"Background execution on mobile requires respecting two very different platform constraints. On Android, we use Headless JS coupled with WorkManager. When a push notification arrives while the app is terminated, Android can launch a HeadlessJsTaskService, spinning up a headless Hermes runtime to sync data to SQLite in the background without launching any UI. Periodic background tasks on Android have a hard minimum interval of 15 minutes and must respect Doze Mode.

On iOS, background execution is strictly governed by the Background Tasks Framework via BGAppRefreshTask. Apple does not guarantee execution frequency; iOS decides when to wake your app based on battery health and user habits, giving you a maximum of roughly 30 seconds. If your task exceeds that window without calling completion, iOS forcefully kills the process."`,
        codeSnippet: `// Android Headless JS Task Registration
import { AppRegistry } from 'react-native';

const BackgroundDataSyncTask = async (taskData) => {
  // Executes in a headless Hermes runtime without UI
  const { syncId } = taskData;
  await syncOfflineDatabase();
  console.log(\`Background sync \${syncId} completed.\`);
};

// Registered in index.js:
AppRegistry.registerHeadlessTask('BackgroundSyncService', () => BackgroundDataSyncTask);`,
        trap: "Attempting to run a continuous 'setInterval' in JavaScript when the app transitions into the background. Both iOS and Android suspend or terminate background timers within seconds of the app leaving the foreground."
      }
    ]
  },
  {
    id: "state",
    title: "4. State Management, Data Layer & Offline Sync Architecture",
    shortTitle: "State & Offline Sync",
    icon: Database,
    count: 6,
    questions: [
      {
        id: "q20",
        number: "Q20",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "Zustand vs Redux Toolkit: When to use transient updates, selector optimization, and store splitting.",
        deepDive: `Choosing between Zustand and Redux Toolkit (RTK) requires evaluating bundle size, boilerplate, and render performance:

Zustand:
- Tiny (~1KB footprint) and unopinionated.
- Built on React 18's 'useSyncExternalStore'.
- Transient Updates: Allows components to subscribe to state mutations *outside* React's render loop via 'useStore.subscribe()'. You can mutate native view styles, update charts, or stream coordinates at 60fps/120fps without triggering React component re-renders.

Redux Toolkit:
- Complete, opinionated enterprise state solution with integrated RTK Query caching.
- Excellent debugging capabilities with Redux DevTools and action serialization.

Selector Optimization:
In both Zustand and RTK, subscribing to the entire store ('const state = useStore()') causes the component to re-render on ANY store mutation. Using granular atomic selectors ('const count = useStore(s => s.count)') ensures re-renders only occur when the selected property reference changes.

Store Splitting:
For large codebases, splitting monolithic state into slice files using the slice pattern ensures clean domain boundaries (e.g. authSlice, chatSlice, settingsSlice) while retaining a single unified store hook.`,
        spokenAnswer: `"When deciding between Zustand and Redux Toolkit, we evaluate project scale and update frequency. RTK is excellent for large enterprise teams that require strict conventions, Redux DevTools time-travel, and built-in caching with RTK Query. Zustand is my preferred choice for high-performance mobile apps because it is tiny, has zero boilerplate, and natively supports transient updates.

A transient update lets us subscribe to high-frequency state changes, like gesture coordinates or audio waveforms, outside the React component render tree using useStore.subscribe(). We can update native refs directly without triggering React re-renders. Furthermore, with Zustand, atomic selector optimization is critical: components must subscribe strictly to granular slices like useStore(s => s.itemCount) to prevent unnecessary render cascades."`,
        codeSnippet: `// Zustand Store with Slices & Transient Updates
import { create } from 'zustand';

export const useAppStore = create((set) => ({
  user: null,
  activeChatCount: 0,
  panPositionX: 0,
  setUser: (user) => set({ user }),
  setPanPositionX: (x) => set({ panPositionX: x }),
}));

// Transient Subscription (Zero React Re-renders at 60fps/120fps):
export function PerformanceTracker() {
  const textRef = useRef(null);

  useEffect(() => {
    // Subscribes outside React render cycle
    const unsub = useAppStore.subscribe(
      (state) => state.panPositionX,
      (x) => {
        // Direct native ref update without React reconciliation!
        if (textRef.current) textRef.current.setNativeProps({ text: \`X: \${x}\` });
      }
    );
    return unsub;
  }, []);

  return <TextInput ref={textRef} editable={false} />;
}`,
        trap: "Destructuring values directly from Zustand without selectors: 'const { user, theme } = useStore()'. This causes the component to re-render on EVERY update in the entire store, breaking memoization."
      },
      {
        id: "q21",
        number: "Q21",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "Designing an Offline-First architecture: SQLite vs WatermelonDB vs MMKV for key-value caching.",
        deepDive: `A production offline-first architecture requires a tiered storage strategy:

Tier 1: MMKV (Synchronous Key-Value Storage)
- Powered by 'mmap' over JSI.
- Best for small, high-frequency metadata: JWT tokens, user preferences, feature flags, and cached configuration objects (<1MB).
- Not suited for relational querying, indexing, or datasets with thousands of records.

Tier 2: Relational SQLite (via 'op-sqlite' or 'react-native-quick-sqlite')
- Direct C++ JSI bindings to SQLite, bypassing bridge serialization.
- Best for structured records, full-text search, and analytical queries where standard SQL schemas are preferred.

Tier 3: WatermelonDB (Reactive Relational Database for React Native)
- Built on top of SQLite, optimized specifically for mobile UI performance.
- Lazy Loading: WatermelonDB does not load full records into memory at once. It loads lightweight ID references and fetches column data only when an item actually renders.
- Reactive UI Integration: Built with RxJS observables. When a row in SQLite updates, only the specific React component observing that record re-renders automatically.`,
        spokenAnswer: `"A production offline-first architecture uses a tiered storage strategy. Tier 1 is MMKV for fast, synchronous key-value storage: authentication tokens, session metadata, and UI preferences. Because MMKV uses memory-mapped files over JSI, reads are instant and synchronous during app boot.

Tier 2 is for large-scale structured application data, where we choose between raw SQLite and WatermelonDB. For apps with tens of thousands of relational records, like an offline chat app or inventory management, WatermelonDB is superior because it implements lazy loading. Instead of loading 5,000 chat messages into JavaScript heap at once, it loads lightweight reference proxies and only fetches column data when a list item renders, keeping memory consumption low. For raw analytical querying or custom indexing, we use op-sqlite via JSI."`,
        codeSnippet: `// WatermelonDB Reactive Model Definition
import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export class MessageModel extends Model {
  static table = 'messages';

  @field('text') text;
  @field('sender_id') senderId;
  @field('status') status; // 'pending' | 'sent' | 'delivered' | 'read'
  @readonly @date('created_at') createdAt;
}

// React Component automatically re-renders when this row mutates:
// const EnhancedMessageItem = withObservables(['message'], ({ message }) => ({
//   message: message.observe(),
// }))(MessageItem);`,
        trap: "Using AsyncStorage or MMKV to store a 10MB JSON string containing 10,000 items. Parsing that 10MB string into JavaScript objects on app startup freezes the JS thread and causes major memory spikes."
      },
      {
        id: "q22",
        number: "Q22",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "Optimistic UI updates with TanStack Query / React Query: Mutation rollback, query cancellation, and cache hydration.",
        deepDive: `Optimistic updates make mobile applications feel instantaneous by updating the UI immediately before the network request resolves.

The TanStack Query Optimistic Update Lifecycle:
1. 'onMutate':
   - Cancel in-flight queries: Call 'queryClient.cancelQueries({ queryKey })' to prevent background refetches from overwriting optimistic data.
   - Snapshot previous state: Call 'queryClient.getQueryData(queryKey)' to capture the exact rollback baseline.
   - Optimistically update cache: Call 'queryClient.setQueryData(queryKey, old => ...)' inserting the new item with a temporary 'pending' state.
   - Return context containing the snapshot.
2. 'onError':
   - If the network fails, roll back the cache: 'queryClient.setQueryData(queryKey, context.previousData)'.
   - Trigger user notification (e.g. retry toast).
3. 'onSettled':
   - Always invalidate the query key: 'queryClient.invalidateQueries({ queryKey })' to ensure local state resynchronizes with the authoritative server state.
4. Cache Hydration:
   - Use 'createAsyncStoragePersister' with MMKV to persist the entire TanStack Query cache to disk for immediate offline loading.`,
        spokenAnswer: `"Optimistic updates create the illusion of zero-latency network interactions. In TanStack Query, the lifecycle is precise: In onMutate, we first call cancelQueries on the query key so an incoming background fetch does not overwrite our pending update. Next, we capture a snapshot of the current cache using getQueryData to preserve the rollback state. Then we call setQueryData to immediately insert the optimistic item with a 'pending' status into the local cache.

If the server mutation rejects in onError, we restore the cache from our rollback snapshot and display a retry toast. Finally, in onSettled, we invalidate the query to sync with server-authoritative data. For offline persistence, we hook TanStack Query's cache into an MMKV persister so the cached data hydrates instantly on cold start."`,
        codeSnippet: `import { useMutation, useQueryClient } from '@tanstack/react-query';

export function useSendChatMessage(chatId) {
  const queryClient = useQueryClient();
  const queryKey = ['messages', chatId];

  return useMutation({
    mutationFn: (newMessage) => api.sendMessage(chatId, newMessage),
    onMutate: async (newMessage) => {
      // 1. Cancel in-flight refetches
      await queryClient.cancelQueries({ queryKey });

      // 2. Snapshot previous cache
      const previousMessages = queryClient.getQueryData(queryKey);

      // 3. Optimistically update local cache
      queryClient.setQueryData(queryKey, (old = []) => [
        ...old,
        { ...newMessage, id: 'temp-' + Date.now(), status: 'pending' },
      ]);

      return { previousMessages };
    },
    onError: (err, newMessage, context) => {
      // 4. Rollback on failure
      if (context?.previousMessages) {
        queryClient.setQueryData(queryKey, context.previousMessages);
      }
    },
    onSettled: () => {
      // 5. Resync with server truth
      queryClient.invalidateQueries({ queryKey });
    },
  });
}`,
        trap: "Omitting 'queryClient.cancelQueries()' in 'onMutate'. If a background refetch resolves immediately after your optimistic update, it will overwrite your optimistic state with stale server data, causing visual flickering."
      },
      {
        id: "q23",
        number: "Q23",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "Conflict resolution in offline syncing: Last-Write-Wins (LWW) timestamping vs Conflict-Free Replicated Data Types (CRDTs).",
        deepDive: `When clients mutate data offline, conflicts arise upon reconnection:

1. Last-Write-Wins (LWW):
   - Every mutation attaches a timestamp (e.g. 'updatedAt: 1718000000'). The server accepts the mutation with the highest timestamp.
   - The Flaw: Susceptible to client clock skew. If a user's phone clock is set 2 hours ahead, their offline updates will overwrite subsequent valid edits from other users. Furthermore, whole-record LWW causes Lost Updates (if User A edits title and User B edits description offline, one edit is wiped out).

2. Field-Level LWW / Version Vectors:
   - Tracks version numbers or timestamps per field rather than per record. If User A changes field 'name' and User B changes 'email', both mutations merge cleanly.

3. CRDTs (Conflict-Free Replicated Data Types):
   - Mathematical data structures designed for distributed systems.
   - Key Principle: Operations are commutative, associative, and idempotent. The order in which concurrent edits are received does not matter; all nodes mathematically converge to the identical state without requiring a central coordinator.
   - State-based CRDTs (Pn-Counters, LWW-Element-Set) and Operation-based CRDTs (used in collaborative platforms like Figma and Apple Notes).`,
        spokenAnswer: `"In offline data synchronization, conflict resolution determines how simultaneous offline mutations converge. The simplest and most common approach is Last-Write-Wins, where the mutation with the highest timestamp overwrites previous values. However, LWW suffers from client clock drift and lost updates: if User A edits the title and User B edits the description while offline, pure LWW wipes out one of their edits.

To solve this in production, we implement Field-Level Versioning or Conflict-Free Replicated Data Types (CRDTs). CRDTs are mathematical data structures where concurrent edits commute, meaning the merge order does not matter; all clients mathematically converge to the identical state without requiring a locking server. For collaborative documents or shared lists, CRDTs like Yjs or Automerge prevent data loss."`,
        codeSnippet: `// Field-Level Conflict Resolution Merger
function mergeFieldLevelLWW(serverRecord, incomingUpdate) {
  const merged = { ...serverRecord };

  for (const [field, update] of Object.entries(incomingUpdate.fields)) {
    const currentServerField = serverRecord.fields?.[field];

    // Merge field only if incoming client timestamp is newer than server field timestamp
    if (!currentServerField || update.timestamp > currentServerField.timestamp) {
      merged.fields[field] = {
        value: update.value,
        timestamp: update.timestamp,
      };
    }
  }

  return merged;
}`,
        trap: "Relying on client-generated timestamps ('new Date().getTime()') for Last-Write-Wins without server clock synchronization. If a user's phone clock is skewed, their offline edits can permanently overwrite newer server data."
      },
      {
        id: "q24",
        number: "Q24",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "MMKV internals: Why is MMKV 30x faster than AsyncStorage? (Memory-mapped mmap files, protobuf binary serialization).",
        deepDive: `AsyncStorage stores key-value pairs in SQLite on Android and individual serialized files on iOS. Every read or write requires an asynchronous bridge round-trip, disk seeks, and UTF-8 JSON parsing.

MMKV (developed by Tencent for WeChat) achieves 30x higher performance through three architectural decisions:

1. Memory-Mapped Files ('mmap' System Call):
   'mmap' maps a file on disk directly into the virtual memory address space of the process. Reading from or writing to the file is as fast as reading or writing to a raw pointer in RAM. The operating system kernel automatically manages flushing dirty memory pages back to flash storage asynchronously. Even if the application crashes, the OS kernel guarantees page persistence without data loss.

2. Protocol Buffers (Protobuf) Serialization:
   Instead of stringifying JavaScript objects to bulky JSON strings, MMKV encodes keys and values into compact binary Protocol Buffers format, minimizing CPU serialization overhead.

3. Synchronous JSI API:
   Because MMKV reads directly from memory pointers in C++, it exposes synchronous JSI methods ('storage.getString(key)'). This eliminates Promise allocations and microtask queuing, allowing synchronous data access during app cold start.`,
        spokenAnswer: `"MMKV is roughly 30 times faster than AsyncStorage due to two core low-level architectural optimizations: mmap and Protocol Buffers. AsyncStorage stores data asynchronously in SQLite or SharedPreferences, requiring disk I/O, JSON string parsing, and asynchronous Promise overhead.

MMKV uses the Unix mmap system call, which maps a disk file directly into the process's virtual memory address space. Reading and writing is as fast as accessing a C++ pointer in RAM, while the OS kernel handles flushing memory pages to disk in the background. Furthermore, MMKV encodes data using compact binary Protocol Buffers instead of UTF-8 JSON strings. In React Native, MMKV hooks directly into Hermes via JSI, allowing synchronous reads and writes during app startup without waiting on promises."`,
        codeSnippet: `import { MMKV } from 'react-native-mmkv';

// Instantiate synchronous encrypted storage instance
export const secureStorage = new MMKV({
  id: 'user-secure-storage',
  encryptionKey: 'platform-keystore-backed-key',
});

// Synchronous operations: Zero Promise overhead!
export const setAuthToken = (token) => secureStorage.set('auth_token', token);
export const getAuthToken = () => secureStorage.getString('auth_token');
export const hasSession = () => secureStorage.contains('auth_token');`,
        trap: "Storing multi-megabyte binary blobs or massive video files directly inside MMKV. MMKV is designed for key-value pairs and structured metadata; large binary files should be stored directly on the file system."
      },
      {
        id: "q25",
        number: "Q25",
        category: "State & Offline Sync",
        difficulty: "Principal / Staff",
        question: "Network resilience: Handling flaky connections, exponential backoff, request deduplication, and retry queues.",
        deepDive: `Mobile networks fluctuate constantly across 5G, 4G, public Wi-Fi, and dead zones.

Core Resilience Patterns:
1. Exponential Backoff with Full Jitter:
   When retrying failed network calls, delay increases exponentially:
   'delay = Math.min(maxDelay, baseDelay * 2 ** attempt) + randomJitter()'
   Adding randomized jitter is critical: if a subway train enters a station and 1,000 phones reconnect at once, jitter prevents them from hitting the backend server at the exact same millisecond (the Thundering Herd problem).
2. In-Flight Request Deduplication:
   If three components mount simultaneously and request '/api/user/profile', a request deduplicator caches the pending Promise and returns the identical promise to all callers, avoiding redundant network requests.
3. Persistent Mutation Queue:
   Mutations executed while offline (e.g. liking a post) are stored in an MMKV/SQLite queue with unique idempotency keys. When NetInfo detects connectivity, the queue drains sequentially.
4. Idempotency Keys:
   Every state-mutating request includes a unique UUID ('X-Idempotency-Key: uuidv4()'). If the network drops after the server processes the request but before the client receives the response, retrying the request will not cause duplicate transactions.`,
        spokenAnswer: `"Building network resilience for mobile requires designing for the reality of flaky networks. First, we implement Exponential Backoff with Full Jitter for transient failures. Jitter is critical: if a subway train enters a station and 500 passengers reconnect simultaneously, jitter randomizes their retry intervals, preventing a thundering herd crash on the API gateway.

Second, we use Request Deduplication: if multiple components mount and request the same user profile, we merge them into a single in-flight Promise. Third, for write mutations executed offline, we store actions in a persistent FIFO queue with UUID-based idempotency keys. When NetInfo detects internet restoration, the queue drains sequentially. The idempotency key ensures that if the server processed the payment but the response dropped due to packet loss, the retry will not double-charge the customer."`,
        codeSnippet: `// Exponential Backoff with Full Jitter & Request Deduplication
const inFlightRequests = new Map();

export async function resilientFetch(url, options = {}, retries = 3, baseDelay = 300) {
  // Deduplicate identical in-flight GET requests
  if (!options.method || options.method === 'GET') {
    if (inFlightRequests.has(url)) return inFlightRequests.get(url);
  }

  const execute = async () => {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await fetch(url, options);
        if (!response.ok && response.status >= 500) {
          throw new Error(\`Server error: \${response.status}\`);
        }
        return await response.json();
      } catch (err) {
        if (attempt === retries) throw err;
        // Exponential backoff with full jitter
        const delay = Math.random() * Math.min(4000, baseDelay * Math.pow(2, attempt));
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  };

  const promise = execute().finally(() => inFlightRequests.delete(url));
  if (!options.method || options.method === 'GET') inFlightRequests.set(url, promise);
  return promise;
}`,
        trap: "Retrying non-idempotent HTTP 4xx client errors (such as 400 Bad Request, 401 Unauthorized, or 403 Forbidden). Only transient 5xx server errors and network timeouts should trigger retry policies."
      }
    ]
  },
  {
    id: "bridge",
    title: "5. Platform Bridge, Native Code & Native SDKs",
    shortTitle: "Native Bridge & SDKs",
    icon: Terminal,
    count: 5,
    questions: [
      {
        id: "q26",
        number: "Q26",
        category: "Native Bridge & SDKs",
        difficulty: "Principal / Staff",
        question: "Writing a TurboModule in C++ and Kotlin/Swift from scratch.",
        deepDive: `Building a New Architecture TurboModule requires four structured steps:

Step 1: Define TypeScript Specification ('NativeCalculator.ts')
Write a static contract extending 'TurboModule' using standard Codegen primitive types. Export via 'TurboModuleRegistry.getEnforcing'.

Step 2: Generate C++ Scaffolding via Codegen
When building Android ('./gradlew generateCodegenArtifactsFromSchema') or iOS ('pod install'), Codegen generates C++ JSI headers and native abstract classes.

Step 3: Implement Android Native Module (Kotlin)
Create a class extending the generated 'NativeCalculatorSpec'. Implement the abstract methods with exact native types (Double, String, Promise). Register the module in a custom 'ReactPackage'.

Step 4: Implement iOS Native Module (Swift / Objective-C++)
Create an Objective-C++ adapter ('.mm') conforming to the generated 'NativeCalculatorSpec' protocol, and delegate calls directly to a clean Swift class.`,
        spokenAnswer: `"To build a TurboModule from scratch, we start with the TypeScript specification as our contract. We create a spec file defining the methods and parameter types, extending TurboModule, and exporting it via TurboModuleRegistry.getEnforcing.

During the build, Codegen parses this TypeScript contract and generates C++ JSI headers and native abstract classes. In Android, we create a Kotlin class extending the generated NativeCalculatorSpec and implement the native logic. On iOS, we create an Objective-C++ wrapper that conforms to the generated protocol and forwards calls to Swift. Finally, we register the module in our native package. Because Codegen enforced the types at compile time, JavaScript can invoke the native method synchronously or asynchronously with complete type safety."`,
        codeSnippet: `// 1. TypeScript Specification (NativeCalculator.ts)
import { TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  add(a: number, b: number): number;
  multiplyAsync(a: number, b: number): Promise<number>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('NativeCalculator');

// 2. Android Implementation (Kotlin):
// class NativeCalculatorModule(reactContext: ReactApplicationContext) : NativeCalculatorSpec(reactContext) {
//   override fun getName(): String = "NativeCalculator"
//   override fun add(a: Double, b: Double): Double = a + b
//   override fun multiplyAsync(a: Double, b: Double, promise: Promise) {
//     promise.resolve(a * b)
//   }
// }`,
        trap: "Using unsupported types in the Codegen TypeScript spec file. Codegen supports strict primitive types, ReadOnlyArrays, and TypedObjects; passing generic 'any' or untyped functions will fail the compilation."
      },
      {
        id: "q27",
        number: "Q27",
        category: "Native Bridge & SDKs",
        difficulty: "Principal / Staff",
        question: "Bridging third-party SDKs (e.g. AdMob, Groq, In-App Purchases, Stripe) and handling native lifecycle callbacks.",
        deepDive: `Bridging third-party native SDKs involves coordinating with platform lifecycle states and UI threading:

1. Platform Lifecycle Management:
   - Android: Implement 'LifecycleEventListener' ('onHostResume', 'onHostPause', 'onHostDestroy'). Video ads, camera feeds, or location listeners must be paused during 'onHostPause' to prevent background battery drain.
   - iOS: Register notification observers for 'UIApplicationDidBecomeActiveNotification' and 'UIApplicationDidEnterBackgroundNotification'.

2. Activity Results & Intent Callbacks:
   Third-party flows (Stripe 3D Secure, Google Sign-In) launch separate native activities. On Android, implement 'ActivityEventListener' to receive 'onActivityResult(requestCode, resultCode, data)' and resolve pending JavaScript promises.

3. Thread Safety & UI Dispatching:
   UI-oriented SDKs (e.g. Google AdMob, Stripe PaymentSheet) must be initialized and presented strictly on the Platform Main UI Thread. Invoking UI methods from a background native module thread causes a fatal 'CalledFromWrongThreadException'.
   - Android: Wrap calls with 'UiThreadUtil.runOnUiThread { ... }'.
   - iOS: Wrap calls with 'DispatchQueue.main.async { ... }'.`,
        spokenAnswer: `"When bridging complex third-party SDKs like AdMob or Stripe, two architectural challenges arise: lifecycle coordination and threading. First, native SDKs require hooks into the platform lifecycle. On Android, our native module implements LifecycleEventListener to intercept onHostResume, onHostPause, and onHostDestroy. This ensures video ads or camera sessions pause when the app is backgrounded to prevent memory leaks and battery drain.

Second, we must register an ActivityEventListener to catch onActivityResult for external payment intents. Third, SDKs that render views must run on the UI Main Thread. We ensure any bridge call that presents a native modal or loads an ad is explicitly dispatched to the main thread using UiThreadUtil.runOnUiThread on Android or DispatchQueue.main on iOS."`,
        codeSnippet: `// Android Native Module with Lifecycle & UI Thread Guarantees
class StripeBridgeModule(private val reactContext: ReactApplicationContext) : 
    ReactContextBaseJavaModule(reactContext), LifecycleEventListener {

    init {
        reactContext.addLifecycleEventListener(this)
    }

    override fun getName() = "StripeBridge"

    @ReactMethod
    fun presentPaymentSheet(clientSecret: String, promise: Promise) {
        // Enforce execution on UI Main Thread:
        UiThreadUtil.runOnUiThread {
            val currentActivity = currentActivity ?: run {
                promise.reject("NO_ACTIVITY", "Activity is null")
                return@runOnUiThread
            }
            // Present native SDK UI cleanly
            NativePaymentSDK.present(currentActivity, clientSecret) { result ->
                promise.resolve(result.isSuccess)
            }
        }
    }

    override fun onHostResume() { /* Resume video / tracking */ }
    override fun onHostPause() { /* Pause background activity */ }
    override fun onHostDestroy() { reactContext.removeLifecycleEventListener(this) }
}`,
        trap: "Invoking a third-party UI SDK directly from the React Native background module thread without switching to the Main Thread. Android will crash immediately with a 'CalledFromWrongThreadException'."
      },
      {
        id: "q28",
        number: "Q28",
        category: "Native Bridge & SDKs",
        difficulty: "Principal / Staff",
        question: "How to handle Android Proguard / R8 minification rules and iOS symbolication for React Native crashes.",
        deepDive: `Production minification and crash symbolication ensure apps remain compact while providing actionable stack traces:

Android ProGuard / R8:
- R8 strips unused Java bytecode and obfuscates class and method names (e.g., 'PaymentManager' becomes 'a.b.c').
- The Risk: React Native uses JSI and reflection across language boundaries. If R8 strips native module methods or Codegen spec classes, release builds crash on startup with 'ClassNotFoundException' or 'NoSuchMethodError'.
- The Solution: Maintain a robust 'proguard-rules.pro' preserving React Native internals, Hermes bindings, and third-party SDK entry points.
- De-obfuscation: Every Gradle release build produces a 'mapping.txt' file. CI/CD pipelines (Fastlane / GitHub Actions) must automatically upload 'mapping.txt' to Sentry or Google Play Console to de-obfuscate crash traces.

iOS Symbolication:
- Release binaries strip debug symbol tables to minimize IPA size. When an app crashes, iOS crash logs record raw hexadecimal memory addresses (e.g., '0x0000000104a3e210').
- The Solution: Symbolication uses dSYM (Debug Symbol) files generated during Xcode archive. The CI/CD pipeline must archive and upload the dSYM package to Sentry or Crashlytics to translate hex addresses back into exact Swift, Objective-C, and C++ file names and line numbers.`,
        spokenAnswer: `"Production minification and crash symbolication are essential for diagnosing real-world crashes. On Android, R8 strips unused Java code and obfuscates class names. If a native module or reflection-based SDK is stripped, the app crashes at launch with a ClassNotFoundException. To fix this, we configure proguard-rules.pro with explicit -keep directives for our TurboModules, JSI bindings, and SDK classes. During every release build, Gradle produces a mapping.txt file, which our CI/CD pipeline automatically uploads to Sentry and Google Play Console for de-obfuscation.

On iOS, release builds strip debug symbols to reduce binary size. We configure Fastlane to archive and upload the dSYM symbol bundles to Sentry so that raw hexadecimal memory addresses in crash logs are translated back into exact Swift, Objective-C, and C++ file names and line numbers."`,
        codeSnippet: `# Android proguard-rules.pro for React Native New Architecture
# Keep React Native internals and JSI bindings
-keep class com.facebook.react.** { *; }
-keep class com.facebook.jni.** { *; }

# Keep TurboModules & Codegen Specs
-keep class * extends com.facebook.react.turbomodule.core.interfaces.TurboModule { *; }
-keep interface * extends com.facebook.react.bridge.JavaScriptModule { *; }

# Keep Hermes Internal bindings
-keep class com.facebook.hermes.unicode.** { *; }
-keep class com.facebook.hermes.instrumentation.** { *; }

# Prevent stripping reflection-based data models
-keepclassmembers class * {
    @com.google.gson.annotations.SerializedName <fields>;
}`,
        trap: "Testing ProGuard/R8 rules only in debug mode. Debug builds bypass ProGuard by default; you must test release builds ('npx react-native run-android --mode=release') before publishing to catch stripped class exceptions."
      },
      {
        id: "q29",
        number: "Q29",
        category: "Native Bridge & SDKs",
        difficulty: "Principal / Staff",
        question: "Deep Linking & Universal Links: Configuring Assetlinks.json on Android, Apple App Site Association (AASA) on iOS, and handling cold start intent URLs.",
        deepDive: `Custom URL schemes ('myapp://') can be registered by any rogue app, enabling link hijacking. Modern production apps use cryptographically verified Universal Links (iOS) and App Links (Android):

1. iOS Universal Links:
   - Host an 'apple-app-site-association' (AASA) file at 'https://domain.com/.well-known/apple-app-site-association'.
   - Must be served with 'application/json' MIME type without a file extension.
   - Contains your Team ID and Bundle ID, specifying permitted path patterns. iOS verifies this domain ownership when the user installs the app.

2. Android App Links:
   - Host 'assetlinks.json' at 'https://domain.com/.well-known/assetlinks.json'.
   - Declares the app package name and SHA256 certificate fingerprint of your signing key. Android verifies domain ownership during installation.

3. Handling Cold Start vs Warm Resume in React Native:
   - Cold Start: When the app is launched from a terminated state via a link tap, call 'Linking.getInitialURL()' during root initialization.
   - Warm Resume: When the app is already open in background, listen to incoming URLs via 'Linking.addEventListener('url', callback)'.`,
        spokenAnswer: `"To implement secure deep linking, we bypass custom URI schemes, which can be easily intercepted by malicious apps, and configure iOS Universal Links and Android App Links. On the web domain, we host two cryptographically verified manifests in the .well-known directory: apple-app-site-association for iOS and assetlinks.json containing our release SHA256 fingerprint for Android.

When the user taps a web link, the operating system verifies the domain association and routes directly into our app without opening the browser. Inside React Native, we must handle two distinct entry states: Cold Start and Warm Resume. In cold start, the app was dead, so we call Linking.getInitialURL() inside app initialization. For warm resume, we attach a Linking.addEventListener('url') listener to route the user to the destination screen."`,
        codeSnippet: `// Unified Deep Link Listener Hook (Cold Start + Warm Resume)
import { useEffect } from 'react';
import { Linking } from 'react-native';

export function useDeepLinkRouting(navigate) {
  useEffect(() => {
    // 1. Cold Start: App was killed, launched via link tap
    Linking.getInitialURL().then((url) => {
      if (url) routeToScreen(url);
    });

    // 2. Warm Resume: App was running in background
    const subscription = Linking.addEventListener('url', ({ url }) => {
      routeToScreen(url);
    });

    return () => subscription.remove();
  }, []);

  const routeToScreen = (url) => {
    const route = parseDeepLink(url);
    if (route) navigate(route.name, route.params);
  };
}`,
        trap: "Testing deep links exclusively when the app is already running in the background. If you fail to test cold launch from a terminated state, uninitialized routing state will cause the app to navigate to the default Home screen, dropping the incoming link."
      },
      {
        id: "q30",
        number: "Q30",
        category: "Native Bridge & SDKs",
        difficulty: "Principal / Staff",
        question: "App size reduction techniques: ABI split apks, ProGuard/R8, Hermes enabled, removing unused native architectures, asset compression.",
        deepDive: `Reducing application download and install size directly boosts conversion rates, particularly in bandwidth-constrained regions:

1. Android App Bundles (AAB) & ABI Splits:
   A single universal APK contains native C++ '.so' binaries for four CPU architectures: 'arm64-v8a', 'armeabi-v7a', 'x86', and 'x86_64'. Shifting from universal APKs to Android App Bundles (AAB) allows Google Play to generate device-specific APKs containing only that device's CPU architecture and screen density, slashing download size by 50% to 60%.

2. ProGuard / R8 Dead Code Elimination:
   Enabling R8 with 'enableProguardInReleaseBuilds = true' removes unused native Java/Kotlin classes and shrinks DEX files.

3. Asset Optimization Pipeline:
   - Convert uncompressed PNGs and JPEGs to modern WebP format, achieving 70% compression with zero visual degradation.
   - Offload large media assets (onboarding video clips, heavy Lottie JSON files) from the local bundle to a CDN, streaming or downloading them on demand.

4. Exclude Unused Native Architectures:
   Ensure emulator x86 architectures are excluded from release builds via 'ndk.abiFilters' in 'android/app/build.gradle'.`,
        spokenAnswer: `"Optimizing mobile binary size is critical for conversion rates in emerging markets. First, we ship Android App Bundles (AAB) instead of universal APKs. Universal binaries bundle native C++ shared libraries for all four architectures: arm64, armeabi-v7a, x86, and x86_64. AAB allows Google Play to generate device-targeted splits, slashing download size by up to 60%.

Second, we enable ProGuard/R8 in release mode, which performs tree-shaking on native Java bytecode and strips dead code paths. Third, enabling Hermes ensures compact ahead-of-time bytecode. Fourth, we audit media assets: converting uncompressed PNGs to WebP reduces image assets by 70%, and we offload large Lottie animations or onboarding video clips to a CDN, fetching them on demand rather than bundling them in the app binary."`,
        codeSnippet: `// android/app/build.gradle Release Optimization Config
android {
    buildTypes {
        release {
            minifyEnabled true
            shrinkResources true
            proguardFiles getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro"
            
            // Build ABI splits for testing standalone APK sizes:
            ndk {
                abiFilters "arm64-v8a", "armeabi-v7a" // Excludes heavy x86 emulator libs
            }
        }
    }
    // Enable Android App Bundle splits
    bundle {
        language { enableSplit = true }
        density { enableSplit = true }
        abi { enableSplit = true }
    }
}`,
        trap: "Bundling raw vector SVGs containing thousands of points or uncompressed audio files directly inside the application asset bundle instead of loading them on demand from a CDN."
      }
    ]
  },
  {
    id: "system-design",
    title: "6. Mobile System Design & Real-World Case Studies",
    shortTitle: "System Design & Scale",
    icon: Shield,
    count: 5,
    questions: [
      {
        id: "q31",
        number: "Q31",
        category: "System Design & Scale",
        difficulty: "Principal / Staff",
        question: "Design an Offline-First WhatsApp-style Chat Client (WebSockets, SQLite message store, delivery ticks, read receipts, optimistic queue).",
        deepDive: `System Architecture for an offline-first messaging client:

1. Core Architectural Principle:
   The local SQLite database is the single source of truth. The UI renders exclusively from SQLite via reactive queries; it never renders directly from WebSocket network payloads.

2. Transport Layer:
   - WebSocket connection for real-time bidirectional message framing with automatic heartbeat ping/pong.
   - HTTP/REST fallback for initial synchronization and media chunk upload/download.

3. Message Send Lifecycle & Optimistic UI:
   - Step 1: User taps Send. Generate a client-side UUIDv4.
   - Step 2: Insert into local SQLite with status 'STATUS_PENDING'. UI renders immediately via reactive database observer.
   - Step 3: Enqueue message in persistent SQLite Mutation Queue.
   - Step 4: WebSocket emits payload '{ id: UUID, text, chatId, timestamp }'.
   - Step 5: Server persists message, emits ACK to sender.
   - Step 6: Sender updates SQLite status to 'STATUS_SENT' (Single Grey Tick).

4. Delivery & Read Receipt Lifecycle:
   - When recipient device receives message and writes to disk, it emits '{ type: "DELIVERY_ACK", id }' to server. Server relays to sender: sender updates SQLite to 'STATUS_DELIVERED' (Double Grey Ticks).
   - When recipient opens conversation view and scrolls past the message, it emits '{ type: "READ_ACK", id }'. Sender updates SQLite to 'STATUS_READ' (Double Blue Ticks).`,
        spokenAnswer: `"To design an offline-first chat client like WhatsApp, the cardinal rule is: the local SQLite database is the single source of truth; the UI never renders directly from network sockets. When a user sends a message, we insert it into local SQLite with a client-generated UUID and a status of PENDING. The UI updates optimistically via a reactive database query. The message is pushed into a persistent FIFO dispatch queue.

The WebSocket client transmits the packet. When the server acknowledges receipt, we update the local SQLite row to SENT, triggering the single tick. When the recipient device writes the message to its local disk, it emits a DELIVERY_ACK, updating the sender's status to DELIVERED, double ticks. When the recipient opens the chat, a READ_ACK updates the status to READ, blue ticks. If the user is offline, messages remain safely buffered in SQLite and drain automatically upon reconnection."`,
        codeSnippet: `// CHAT SYSTEM ARCHITECTURE
// [ UI Component ] <== Observes ==> [ Local SQLite DB (Source of Truth) ]
//        |                                 ^
//   (User Sends)                           | (Updates Status: Pending -> Sent)
//        v                                 |
// [ Optimistic Insert ] -> [ Persistent Queue ] -> [ WebSocket Manager ]
//                                                           |
//                                                (Network Transmission)
//                                                           v
//                                                  [ Backend Gateway ]

// SQLite Schema:
// CREATE TABLE messages (
//   id TEXT PRIMARY KEY,
//   chat_id TEXT NOT NULL,
//   sender_id TEXT NOT NULL,
//   text TEXT NOT NULL,
//   status TEXT NOT NULL, -- 'pending' | 'sent' | 'delivered' | 'read'
//   created_at INTEGER NOT NULL
// );`,
        trap: "Generating message IDs on the backend server. If IDs are generated by the server, an offline client cannot establish relational links for replies, attachments, or optimistic state before receiving network confirmation. Always generate cryptographically random UUIDs on the client."
      },
      {
        id: "q32",
        number: "Q32",
        category: "System Design & Scale",
        difficulty: "Principal / Staff",
        question: "Design an Instagram/TikTok style infinite scrolling media feed (Prefetching, video player pool recycling, audio focus management, memory limits).",
        deepDive: `Video feeds operate under tight mobile constraints: hardware decoder limits, GPU bandwidth, memory ceilings, and audio focus:

1. Video Player Object Pool:
   Instantiating a native video player ('ExoPlayer' on Android, 'AVPlayer' on iOS) consumes 30MB to 50MB of RAM and binds a hardware video decoder. Mobile devices have strict hardware limits (typically 4 to 8 concurrent hardware decoders).
   - The Solution: Maintain a strict pool of exactly 3 video players:
     - Player 1: Active Player (currently visible video).
     - Player 2: Pre-buffering Player (the immediate next video in feed).
     - Player 3: Cached Player (the previous video for upward scroll).
   - Off-screen cards render lightweight WebP thumbnail posters.

2. Video Segment Prefetching:
   Integrate a local caching proxy (e.g. 'AndroidVideoCache'). The proxy pre-downloads the first 2 to 3 seconds (chunk segments) of the next 2 videos in the list. When the user swipes, playback starts instantly from the local cache.

3. Viewport Intersection:
   Use FlashList with 'viewabilityConfig' set to 'itemVisiblePercentThreshold: 80'. Video playback begins only when a card is at least 80% centered in the viewport.

4. Audio Focus Coordination:
   Manage platform audio focus ('AudioManager' on Android, 'AVAudioSession' on iOS). When an unmuted video begins playback, request transient audio focus to pause background audio, and abandon focus immediately when scrolled away.`,
        spokenAnswer: `"Designing a high-performance TikTok or Instagram video feed requires balancing GPU decoders, network prefetching, and memory. Mobile hardware has a hard limit on simultaneous hardware video decoders; creating a new video player for every feed item will crash the app within 10 scrolls.

We implement a Video Player Pool with a fixed size of three players: one active player rendering the centered video, one pre-buffering the next video, and one holding the previous video. Off-screen cards render lightweight WebP thumbnail posters. We use FlashList with an 80% viewport visibility threshold to trigger playback. For smooth transitions, we integrate a local caching proxy that pre-downloads the first 3 seconds of the next two videos. Finally, we manage native Audio Focus so that scrolling past an unmuted video immediately yields audio control."`,
        codeSnippet: `// Viewability Configuration for Autoplay
const viewabilityConfig = {
  itemVisiblePercentThreshold: 80, // Must be 80% visible to autoplay
  minimumViewTime: 150,            // Debounce rapid swipe passes
};

const onViewableItemsChanged = useRef(({ viewableItems }) => {
  if (viewableItems.length > 0) {
    const centeredItem = viewableItems[0].item;
    // Assign active video player to centered card, pause off-screen players
    PlayerPoolManager.setActivePlayer(centeredItem.id);
  }
}).current;`,
        trap: "Keeping video players allocated in off-screen list items. On Android, exceeding the maximum number of hardware 'MediaCodec' instances throws an uncatchable 'MediaCodec.CodecException: allocate failed' crash."
      },
      {
        id: "q33",
        number: "Q33",
        category: "System Design & Scale",
        difficulty: "Principal / Staff",
        question: "Design a Dynamic Push Notification and In-App Update Engine (FCM / APNs, rich notifications, silent push background sync, Google In-App Updates).",
        deepDive: `A production notification and update engine coordinates real-time messaging with native platform lifecycles:

1. Push Notification Architecture:
   - Google Firebase Cloud Messaging (FCM) on Android and Apple Push Notification service (APNs) on iOS.
   - Notification Types:
     - Visible Notifications: Contain a 'notification' payload; handled directly by the OS system tray when in background.
     - Silent Push Notifications: Contain only a 'data' payload with 'content-available: 1' (iOS) or high priority (Android). Wakes the app in the background for up to 30 seconds to fetch fresh data and pre-populate SQLite before the user taps the app icon.

2. Rich Notifications:
   Use native extensions (iOS Notification Service Extension) to decrypt end-to-end payloads, download dynamic image/video attachments, and render interactive action buttons (e.g. "Reply", "Approve").

3. In-App Update Engine (Google Play In-App Updates API):
   - Flexible Updates: For non-breaking improvements. Downloads in the background while the user continues using the app. Once downloaded, presents a non-blocking toast prompting restart.
   - Immediate Updates: For critical security fixes or breaking database migrations. Displays a blocking fullscreen modal preventing app access until the update is applied.`,
        spokenAnswer: `"A production notification and update engine integrates push services with dynamic native lifecycle updates. For push notifications, we handle both visible alerts and silent background syncs. Silent push notifications carry a content-available flag that awakens the app in the background for 30 seconds, allowing Headless JS or native workers to pre-fetch new data into SQLite so that when the user taps the app, the content is already there with zero loading spinner.

On iOS, we use a Notification Service Extension to mutate incoming payloads: decrypting encrypted payloads and downloading rich media attachments before the banner appears. For app updates, we integrate Android's Google Play In-App Update API with two modes: Flexible Updates for minor feature releases that download in the background, and Immediate Updates that block the UI for critical database migrations or breaking API deprecations."`,
        codeSnippet: `// Android In-App Update Manager Integration (Kotlin)
fun checkForAppUpdates(activity: Activity) {
    val appUpdateManager = AppUpdateManagerFactory.create(activity)
    val appUpdateInfoTask = appUpdateManager.appUpdateInfo

    appUpdateInfoTask.addOnSuccessListener { info ->
        if (info.updateAvailability() == UpdateAvailability.UPDATE_AVAILABLE) {
            if (info.clientVersionStalenessDays() ?: 0 > 14) {
                // Immediate update for versions older than 14 days
                appUpdateManager.startUpdateFlowForResult(
                    info, AppUpdateType.IMMEDIATE, activity, UPDATE_REQUEST_CODE
                )
            } else {
                // Flexible update for minor incremental releases
                appUpdateManager.startUpdateFlowForResult(
                    info, AppUpdateType.FLEXIBLE, activity, UPDATE_REQUEST_CODE
                )
            }
        }
    }
}`,
        trap: "Sending large JSON payloads inside push notifications. APNs enforces a strict 4KB payload size limit; exceeding 4KB causes Apple's gateway to drop the notification silently."
      },
      {
        id: "q34",
        number: "Q34",
        category: "System Design & Scale",
        difficulty: "Principal / Staff",
        question: "Design a Cross-Platform In-App Purchase & Subscription System (StoreKit 2, Google Play Billing Library, server-side receipt validation, grace periods).",
        deepDive: `Building a subscription engine across Apple StoreKit 2 and Google Play Billing Library requires a zero-trust security architecture:

1. Zero-Trust Client Architecture:
   The React Native mobile client must NEVER grant entitlements or unlock premium features directly based on client-side purchase success events. Client callbacks can be trivially spoofed on rooted or jailbroken devices using runtime hooking tools (like Frida).

2. Server-Side Cryptographic Validation:
   - Step 1: Client initiates purchase sheet via native StoreKit 2 / Google Play Billing.
   - Step 2: On successful transaction, the client receives a signed JWS transaction string (Apple) or Purchase Token (Google).
   - Step 3: Client transmits the token to your secure backend API.
   - Step 4: Backend calls the Apple App Store Server API or Google Play Developer API to verify cryptographic authenticity.
   - Step 5: Backend updates PostgreSQL user entitlements and returns the unlocked status to the client.

3. Server-to-Server Webhook Synchronization:
   Configure Apple App Store Server Notifications (V2) and Google Cloud Pub/Sub Real-Time Developer Notifications (RTDN).
   These webhooks notify your backend immediately when:
   - A subscription auto-renews.
   - A payment fails and the user enters a Billing Retry Grace Period.
   - A user cancels, pauses, or requests a refund.`,
        spokenAnswer: `"Architecting a cross-platform subscription system requires a zero-trust model where the mobile client never grants entitlements directly. In our architecture, the React Native client interacts with StoreKit 2 and Google Play Billing solely to display localized currency and initiate native checkout sheets. When the user completes payment, the client receives a signed purchase token and immediately forwards it to our secure backend API.

Our server validates the cryptographic receipt directly with Apple and Google servers, persists the subscription record in PostgreSQL, and returns the unlocked entitlement to the client. Furthermore, we implement Server-to-Server webhooks: Apple Server Notifications V2 and Google Cloud Pub/Sub RTDN. When a subscription auto-renews, lapses into a billing retry grace period, or is refunded, the webhook updates the user's entitlement instantly, eliminating fraud and sync discrepancies."`,
        codeSnippet: `// SUBSCRIPTION SECURITY ARCHITECTURE
// [ Mobile Client ] -> Initiates Purchase -> [ Apple / Google Store ]
//        |                                             |
//        | (Receives Signed Purchase Token)            |
//        v                                             |
// [ POST /api/v1/subscriptions/verify ]                |
//        |                                             |
//        v                                             v
// [ Backend Server ] === Cryptographic Check ===> [ Store Server API ]
//        |
//        +-> (Valid?) -> Grant Entitlement in DB -> Return Premium Access
//
// Webhook Channel:
// [ Apple / Google RTDN ] === Server-to-Server Webhook ===> [ Backend ]
// (Handles Grace Periods, Auto-Renewals, Chargebacks automatically)`,
        trap: "Validating receipts directly from the mobile app to Apple or Google servers, or trusting the client's 'purchaseSuccess' callback. Anyone running an HTTP proxy or a jailbroken device can spoof a 200 OK receipt and unlock your entire app for free."
      },
      {
        id: "q35",
        number: "Q35",
        category: "System Design & Scale",
        difficulty: "Principal / Staff",
        question: "Design an Analytics & Crash Reporting Pipeline for 250K+ DAU without degrading battery life or frame rates (Batching, SQLite buffer, gzip compression).",
        deepDive: `At 250K Daily Active Users generating 50 events per session, an app produces 12.5 million analytics events daily. Firing an HTTP request for every individual event will rapidly drain battery, saturate the cellular radio, drop UI frames, and overload backend ingest gateways.

Three-Tier Pipeline Architecture:
1. Stage 1: In-Memory Ring Buffer:
   Calling 'analytics.track('event')' pushes the event into an in-memory queue. This operation executes in under 0.1ms via JSI without blocking the JS event loop.
2. Stage 2: SQLite Local Spooling:
   Every 10 seconds, or whenever the in-memory queue reaches 20 events, the queue flushes to a local SQLite buffer table. This guarantees zero data loss if the application crashes or is killed by the OS.
3. Stage 3: Batch Network Transmission:
   A background worker queries batches of 50 to 100 events from SQLite, serializes them to JSON, and compresses the payload using Gzip (reducing upload payload size by up to 85%). The compressed batch is dispatched in a single HTTP POST request.
4. Battery & Radio Awareness:
   Mobile cellular radios consume significant power transitioning from idle to active transmission states (taking up to 20 seconds to return to low-power sleep). The pipeline defers transmission when the battery is under 15% or the device is offline, batching events until the device connects to Wi-Fi or connects to power.`,
        spokenAnswer: `"For an app with 250,000 DAU generating tens of millions of events, sending individual network calls for analytics would destroy battery life and degrade UI frame rates by constantly waking the cellular radio. We design a three-stage buffered pipeline. Stage 1 is an in-memory queue where event tracking calls take under a millisecond via JSI.

Stage 2 is a local SQLite spooling buffer: every 10 seconds or every 20 events, the memory queue flushes to an encrypted SQLite table to prevent data loss across crashes. Stage 3 is batch network transmission: a background worker queries 100 events from SQLite, compresses the batch with Gzip to cut payload size by 85%, and transmits it in a single HTTP request. We also throttle dispatch frequency based on battery state and network connectivity. For crashes, native signal handlers catch fatal C++ and native crashes, writing an emergency crash dump to disk before process death."`,
        codeSnippet: `// Batch Analytics Spooler Implementation
class AnalyticsSpooler {
  constructor() {
    this.memoryQueue = [];
    this.flushInterval = setInterval(() => this.flushToDatabase(), 10000);
  }

  track(eventName, properties = {}) {
    this.memoryQueue.push({
      id: generateUUID(),
      event: eventName,
      props: properties,
      timestamp: Date.now(),
    });
    if (this.memoryQueue.length >= 20) this.flushToDatabase();
  }

  async flushToDatabase() {
    if (this.memoryQueue.length === 0) return;
    const batch = [...this.memoryQueue];
    this.memoryQueue = [];
    // Writes batch atomically to SQLite local buffer table
    await db.executeBatchInsert('analytics_buffer', batch);
  }

  async dispatchBatches(networkWorker) {
    const records = await db.query('SELECT * FROM analytics_buffer LIMIT 100');
    if (records.length === 0) return;

    // Compress batch with Gzip before transmitting over cellular network
    const compressed = await gzipCompress(JSON.stringify(records));
    await networkWorker.post('/v1/analytics/batch', compressed, {
      headers: { 'Content-Encoding': 'gzip' },
    });
    await db.execute('DELETE FROM analytics_buffer WHERE id IN (?)', records.map(r => r.id));
  }
}`,
        trap: "Triggering an individual unbatched HTTP POST request on every button tap or navigation event. The cellular radio takes up to 20 seconds to return to low-power sleep after every transmission; continuous individual calls keep the radio pinned in high-power mode, draining 10% to 20% battery per hour."
      }
    ]
  },
  {
    id: "production",
    title: "7. Production Case Studies (Amit's Shipped Apps)",
    shortTitle: "Live App Case Studies",
    icon: Boxes,
    count: 5,
    questions: [
      {
        id: "q36",
        number: "Q36",
        category: "Production Case Studies",
        difficulty: "Staff / Lead",
        question: "How do you automate a zero-touch mobile release pipeline using Expo EAS, GitHub Actions, and Google Play Developer API (slashing manual release overhead by 40%)?",
        deepDive: `Manual mobile releases are notoriously error-prone: forgetting to increment build numbers, signing with mismatched local keystores, and manually uploading 80MB binaries through slow browser tabs.
At Destya Studio, we eliminated all manual release steps by engineering an automated continuous delivery engine:
1. Git Tag Trigger:
   Pushing a tag like 'v1.4.2' triggers a GitHub Actions workflow that executes TypeScript typechecks, linting, and Jest tests.
2. Cloud Compilation via Expo EAS:
   The action triggers 'eas build --platform all --profile production --non-interactive'. EAS builds on remote macOS/Linux runners, securely injecting Apple distribution certificates and Android upload keys from encrypted secrets vaults.
3. Automated Store Ingestion:
   Once the AAB and IPA binaries compile, EAS auto-submits the artifacts to Google Play Internal Testing and Apple TestFlight.
4. Google Play Developer API Promotion Script:
   A custom Node.js script authenticates with a Google Cloud Service Account, queries the newly uploaded version code, and automatically promotes the build from the internal testing track to closed beta testers.
5. Result:
   Developers write code, push a git tag, and walk away. What used to consume 45 minutes of manual babysitting per release now happens in zero active developer seconds, cutting release overhead by 40%.`,
        spokenAnswer: `"At Destya Studio, manual deployments were eating hours of developer time and risking human error with credentials. I automated the entire release lifecycle. Whenever we tag a release in git, GitHub Actions kicks off our pipeline. It runs our test suite, triggers remote cloud compilation via Expo EAS for both Android and iOS, and signs the binaries using cloud secrets.
Once the Android App Bundle is generated, a custom Node.js script using the Google Play Developer API authenticates with our service account and automatically publishes the build to our internal test track and notifies QA testers. This eliminated local environment drift, removed human keystore errors, and slashed our manual release overhead by 40%."`,
        codeSnippet: `// .github/workflows/release.yml (Automated EAS & Play Store Promotion)
name: Production Mobile Release
on:
  push:
    tags: ['v*.*.*']

jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'npm' }
      - run: npm ci
      - run: npx expo-doctor && npm test
      - name: Build & Submit via EAS
        env:
          EXPO_TOKEN: \${{ secrets.EXPO_TOKEN }}
        run: |
          npx eas-cli build --platform all --profile production --auto-submit --non-interactive
      - name: Promote Track via Google Play Developer API
        env:
          GOOGLE_SERVICE_ACCOUNT_KEY: \${{ secrets.PLAY_STORE_JSON_KEY }}
        run: node scripts/promote-play-store-track.js --from internal --to beta`,
        trap: "Performing production builds on local developer laptops where unsaved environment variables, dirty working trees, or differing Node/Gradle versions lead to irreproducible 'works on my machine' production bugs."
      },
      {
        id: "q37",
        number: "Q37",
        category: "Production Case Studies",
        difficulty: "Staff / Lead",
        question: "How do you architect a sub-100ms real-time partner sync experience using Firebase Firestore listeners without server bills or WebSocket maintenance?",
        deepDive: `In 'AI Icebreaker: Question Games', Couple Mode allows two partners on separate mobile phones to view questions, tap answers, and see their partner's reactions update in real time.
Instead of spinning up and paying for an always-on Node.js WebSocket cluster, we designed a serverless real-time synchronization engine using Firebase Firestore:
1. Session Document Schema:
   A shared document '/sessions/{sessionId}' holds { currentCardId, partnerA: { status, answer }, partnerB: { status, answer }, updatedAt }.
2. Real-Time Snapshot Listener:
   Both clients attach an 'onSnapshot()' listener to this single document. Firestore maintains an open HTTP/2 multiplexed gRPC stream, pushing delta updates in under 80ms over cellular networks.
3. Race Condition Prevention via Transactions:
   When both partners tap simultaneously, standard document updates can overwrite each other. We execute mutations inside 'runTransaction()', reading the latest server state and atomically applying the answer before committing.
4. Memory Leak Prevention:
   A classic React Native leak happens when users navigate away while the Firestore stream is open. We wrap the listener in a custom hook that unbinds the snapshot listener inside the 'useEffect' cleanup callback and on AppState background transitions to preserve battery.`,
        spokenAnswer: `"In our AI Icebreaker app, we needed a seamless real-time couple mode where two remote partners can interact with zero perceived lag. Rather than deploying and managing an expensive custom WebSocket cluster, I leveraged Firestore's real-time snapshot listeners over HTTP/2.
Both devices subscribe to a shared session document. When either partner answers a prompt, we execute an atomic Firestore transaction to prevent race conditions if both tap at the exact same millisecond. The delta payload updates on the partner's screen in under 80 milliseconds. Crucially, to prevent quota burnout and memory leaks, we wrap the listener in a lifecycle hook that unsubscribes the moment the screen unmounts or the app goes into the background."`,
        codeSnippet: `// Custom Hook: usePartnerSession.js (Real-time sync with cleanup)
import { useEffect, useState } from "react";
import { doc, onSnapshot, runTransaction } from "firebase/firestore";
import { db } from "../lib/firebase";

export function usePartnerSession(sessionId, currentUserId) {
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!sessionId) return;
    const sessionRef = doc(db, "sessions", sessionId);

    // Attach real-time snapshot stream
    const unsubscribe = onSnapshot(sessionRef, (snapshot) => {
      if (snapshot.exists()) {
        setSession(snapshot.data());
      }
    }, (error) => console.error("Firestore sync error:", error));

    // Cleanup: Mandatory unsubscribe to kill open gRPC stream on unmount
    return () => unsubscribe();
  }, [sessionId]);

  const submitAnswer = async (selectedOptionIndex) => {
    const sessionRef = doc(db, "sessions", sessionId);
    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(sessionRef);
      if (!snap.exists()) throw new Error("Session expired");
      const current = snap.data();
      transaction.update(sessionRef, {
        [\`responses.\${currentUserId}\`]: {
          option: selectedOptionIndex,
          answeredAt: Date.now(),
        },
        lastUpdated: Date.now(),
      });
    });
  };

  return { session, submitAnswer };
}`,
        trap: "Omitting the 'unsubscribe()' callback in useEffect cleanup. The open gRPC listener continues to run in the background, firing state updates on unmounted components and draining Firebase free-tier read limits in hours."
      },
      {
        id: "q38",
        number: "Q38",
        category: "Production Case Studies",
        difficulty: "Staff / Lead",
        question: "How do you build a 60fps custom interactive vector wheel with dynamic slices, polar trigonometry, exponential deceleration physics, and synchronized tactile haptics?",
        deepDive: `In 'Spinny: Random Picker Wheel', users create custom decision wheels with 2 to 30 custom options. The wheel must spin with realistic momentum and feel physically satisfying.
Engineering Architecture:
1. Dynamic SVG Slice Generation (Polar to Cartesian):
   Using 'react-native-svg', each pie slice is calculated mathematically. Given an angle step (theta = 2pi / N), we convert polar angles to Cartesian SVG arc coordinates:
   x = cx + r * cos(angle), y = cy + r * sin(angle).
   We construct SVG path commands 'M cx,cy L x1,y1 A r,r 0 largeArc,1 x2,y2 Z'.
2. Physics & Exponential Deceleration:
   We drive the rotation using React Native Reanimated 3 with 'withTiming' and 'Easing.out(Easing.cubic)'. The target rotation is calculated as:
   finalAngle = currentAngle + (fullRotations * 360) + targetSliceOffset.
   Because Reanimated executes on the Native UI thread worklet, the wheel spins at a locked 60fps/120Hz without a single dropped frame.
3. Synchronized Audio & Tactile Haptics:
   To give the user the tactile sensation of a real mechanical peg wheel clicking, we monitor slice boundary crossings. As each slice passes the top marker, we trigger an instantaneous native haptic impulse ('Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)') and audio tick.
4. Mathematical Winner Resolution:
   Normalized final rotation modulo 360 gives the exact winning slice index deterministically, without relying on asynchronous collision detection.`,
        spokenAnswer: `"In our Spinny app, achieving tactile, mechanical realism required blending geometry with high-performance animation. I designed the wheel using react-native-svg, converting polar coordinates into SVG arc path definitions dynamically for any slice count from 2 to 30.
To animate the spin, we bypass React state renders and run the rotation entirely on the UI thread using Reanimated 3 with an exponential cubic deceleration curve. For game feel, as the wheel decelerates, we track peg crossings on the UI thread and fire synchronized micro-haptics and audio clicks. The final winning slice is resolved mathematically via modulo 360 calculation, guaranteeing 100% deterministic results with zero frame drops."`,
        codeSnippet: `// Vector Slice Calculation & Reanimated Spin Physics
import Svg, { Path, G } from "react-native-svg";
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from "react-native-reanimated";

// Polar to Cartesian Trigonometry
function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

export function createPieSlicePath(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return \`M \${cx} \${cy} L \${start.x} \${start.y} A \${r} \${r} 0 \${largeArcFlag} 0 \${end.x} \${end.y} Z\`;
}

// UI Thread Reanimated Deceleration
export function spinWheel(rotationSharedVal, winningIndex, sliceCount, onComplete) {
  const sliceAngle = 360 / sliceCount;
  const targetOffset = 360 - (winningIndex * sliceAngle + sliceAngle / 2);
  const totalRotation = rotationSharedVal.value + 360 * 5 + targetOffset; // 5 full spins

  rotationSharedVal.value = withTiming(totalRotation, {
    duration: 4500,
    easing: Easing.out(Easing.cubic),
  }, (finished) => {
    if (finished && onComplete) runOnJS(onComplete)(winningIndex);
  });
}`,
        trap: "Driving SVG rotations through React state re-renders (e.g. setState in requestAnimationFrame). Re-rendering the virtual DOM on every frame causes JS thread congestion and noticeable frame stutter on mid-range Android devices."
      },
      {
        id: "q39",
        number: "Q39",
        category: "Production Case Studies",
        difficulty: "Staff / Lead",
        question: "How do you design an enterprise-grade mobile localization architecture supporting 7 languages, dynamic hot-swapping, and Right-to-Left (RTL) layout mirroring?",
        deepDive: `Building global consumer apps requires going beyond simple English strings. In Spinny and Trivia Quest, we engineered a localization engine supporting 7 languages (English, Spanish, Hindi, French, German, Japanese, and Arabic).
Core Engineering Architecture:
1. Dynamic Resource Loading:
   Rather than bundling all language strings into the initial main bundle, translation dictionaries are separated into language modules loaded on demand or cached in MMKV.
2. Parameter Interpolation & Pluralization:
   Simple string replacements fail with complex language grammars (e.g. Russian and Arabic have multiple plural categories). The localization engine parses ICU message format syntax: 'You have {count, plural, one{# life} other{# lives}} left'.
3. Bi-Directional RTL Mirroring:
   For Arabic, the UI must mirror horizontally. We configure React Native's 'I18nManager.allowRTL(true)'. Rather than hardcoding 'marginLeft' or 'paddingRight', all layout styles use flexbox logical properties ('marginStart', 'marginEnd', 'paddingStart', 'paddingEnd').
4. Dynamic Language Switching Without App Restart:
   React Native standardly requires an app restart to apply RTL changes. We engineered a global LocalizationContext that dynamically re-renders screen containers and flips directional icons without forcing users to restart their application.`,
        spokenAnswer: `"In our apps, supporting 7 languages was essential for international user acquisition. I architected our localization system around three pillars: modular string dictionaries, pluralization grammar, and bi-directional layout support. We use logical flexbox styling properties like marginStart and marginEnd instead of hardcoded left and right so our layouts automatically mirror when rendering Arabic.
We also built a dynamic translation context that allows users to hot-swap languages in app settings instantly without requiring an app reboot. This internationalization infrastructure enabled organic distribution in over 30 countries with zero layout regressions."`,
        codeSnippet: `// Internationalization Architecture (i18n.js)
import { I18nManager } from "react-native";
import * as Localization from "expo-localization";

const DICTIONARIES = {
  en: () => require("./locales/en.json"),
  es: () => require("./locales/es.json"),
  hi: () => require("./locales/hi.json"),
  fr: () => require("./locales/fr.json"),
  de: () => require("./locales/de.json"),
  ja: () => require("./locales/ja.json"),
  ar: () => require("./locales/ar.json"),
};

class LocalizationEngine {
  constructor() {
    this.locale = Localization.getLocales()[0]?.languageCode || "en";
    this.isRTL = this.locale === "ar";
    if (this.isRTL !== I18nManager.isRTL) {
      I18nManager.allowRTL(this.isRTL);
      I18nManager.forceRTL(this.isRTL);
    }
    this.strings = DICTIONARIES[this.locale] ? DICTIONARIES[this.locale]() : DICTIONARIES.en();
  }

  t(key, params = {}) {
    let str = this.strings[key] || DICTIONARIES.en()[key] || key;
    Object.keys(params).forEach((param) => {
      str = str.replace(new RegExp(\`{{\${param}}}\`, "g"), params[param]);
    });
    return str;
  }
}

export const i18n = new LocalizationEngine();`,
        trap: "Using hardcoded 'left', 'right', and asymmetrical margin rules in stylesheets. In Arabic RTL environments, hardcoded left/right styles cause text, back buttons, and icons to overlap and break visual alignment."
      },
      {
        id: "q40",
        number: "Q40",
        category: "Production Case Studies",
        difficulty: "Staff / Lead",
        question: "How do you architect high-yield AdMob monetization across 240,000+ organic users without degrading 60fps UX or tanking 30-day retention?",
        deepDive: `Monetizing 240,000+ organic users across 5 native Android apps with 54M+ engagement events required an obsession with balancing user retention against ad load rates. Aggressive or un-optimized ads destroy app store ratings and user retention.
The Production Monetization Architecture:
1. Waterfall Mediation & Pre-Caching:
   Never trigger 'ad.load()' when a user taps a button. Network latency causes a 2-3 second frozen screen. We built an autonomous ad preloader singleton: the moment the app mounts or an ad is dismissed, the next interstitial ad preloads silently in the background.
2. Dynamic Frequency Capping via Remote Config:
   Rather than hardcoding ad frequency in the APK, we configure dynamic capping thresholds in Firebase Remote Config (e.g. minimum 180 seconds and 3 user actions between interstitial impressions). If retention drops in a specific country, we dial down frequency server-side in real time without submitting an app update.
3. Frame Protection & Thread Isolation:
   Loading rich HTML5 video creatives can cause garbage collection spikes and drop UI frames. We schedule ad loading calls strictly inside 'InteractionManager.runAfterInteractions()' or when the user is on static screens, ensuring game animations and transitions remain at a locked 60fps.
4. Result:
   Generated commercial ad revenue across 240,000+ users while maintaining a stellar 4.5+ star rating across 145,000+ store reviews.`,
        spokenAnswer: `"Across my native Android portfolio of 240,000 users and 54 million events, monetization was treated as an engineering discipline. If you show ads poorly, your 30-day retention collapses. I architected our AdMob integration around three rules: pre-caching, remote frequency capping, and frame budget protection.
We never load ads on demand; an autonomous preloader keeps one interstitial warmed in memory. We control ad frequency caps via Firebase Remote Config so we can adjust monetization thresholds by market in real time without updating the app. And we schedule ad preloads during interaction lulls using InteractionManager so video ad buffering never steals frames from user interactions. That is how we achieved consistent monetization while maintaining a 4.5+ star rating."`,
        codeSnippet: `// Autonomous AdMob Pre-caching Manager
import { InterstitialAd, AdEventType } from "react-native-google-mobile-ads";
import { InteractionManager } from "react-native";

class AdManager {
  constructor() {
    this.interstitial = null;
    this.isLoaded = false;
    this.lastShownTimestamp = 0;
    this.minIntervalMs = 180000; // 3-minute cap from Remote Config
  }

  init(adUnitId) {
    this.adUnitId = adUnitId;
    this.preloadNextAd();
  }

  preloadNextAd() {
    // Schedule preloading during CPU idle frames to prevent UI thread drops
    InteractionManager.runAfterInteractions(() => {
      this.interstitial = InterstitialAd.createForAdRequest(this.adUnitId);
      this.interstitial.addAdEventListener(AdEventType.LOADED, () => {
        this.isLoaded = true;
      });
      this.interstitial.addAdEventListener(AdEventType.CLOSED, () => {
        this.isLoaded = false;
        this.preloadNextAd(); // Warm up next ad immediately
      });
      this.interstitial.load();
    });
  }

  showIfEligible() {
    const now = Date.now();
    if (this.isLoaded && (now - this.lastShownTimestamp >= this.minIntervalMs)) {
      this.lastShownTimestamp = now;
      this.interstitial.show();
      return true;
    }
    return false;
  }
}

export const ads = new AdManager();`,
        trap: "Invoking 'interstitial.load()' directly inside a user tap handler and then immediately calling 'interstitial.show()'. If the network is slow, the user is left looking at an unresponsive, frozen app for 3 to 5 seconds before the ad pops up."
      }
    ]
  }
];

export default function TechnicalQAPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState("all");
  const [expandedCards, setExpandedCards] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  // Flatten all questions for quick filtering
  const allQuestions = useMemo(() => {
    return MASTERCLASS_SECTIONS.flatMap((sec) => sec.questions);
  }, []);

  // Filter questions based on category tab & search query
  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((item) => {
      const matchesSection =
        selectedSection === "all" ||
        (selectedSection === "architecture" && item.category === "Architecture & Internals") ||
        (selectedSection === "performance" && item.category === "60fps Performance") ||
        (selectedSection === "memory" && item.category === "Memory & Profiling") ||
        (selectedSection === "state" && item.category === "State & Offline Sync") ||
        (selectedSection === "bridge" && item.category === "Native Bridge & SDKs") ||
        (selectedSection === "system-design" && item.category === "System Design & Scale") ||
        (selectedSection === "production" && item.category === "Production Case Studies");

      if (!matchesSection) return false;

      if (!searchQuery.trim()) return true;

      const query = searchQuery.toLowerCase();
      return (
        item.question.toLowerCase().includes(query) ||
        item.number.toLowerCase().includes(query) ||
        item.deepDive.toLowerCase().includes(query) ||
        item.spokenAnswer.toLowerCase().includes(query) ||
        item.trap.toLowerCase().includes(query)
      );
    });
  }, [allQuestions, selectedSection, searchQuery]);

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    const next = {};
    filteredQuestions.forEach((q) => {
      next[q.id] = true;
    });
    setExpandedCards(next);
  };

  const collapseAll = () => {
    setExpandedCards({});
  };

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-32">
      <SiteNav activePath="/prep" />

      {/* Header */}
      <header className="pt-32 pb-12 px-6 max-w-5xl mx-auto border-b border-border">
        <Link
          href="/prep"
          className="inline-flex items-center text-xs font-mono text-secondary hover:text-accent mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Mission Control Dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono text-xs">
            <Code2 className="w-3 h-3 mr-1 inline" /> Technical Interview Masterclass
          </Badge>
          <span className="text-secondary text-xs font-mono">35 Comprehensive Deep-Dive Questions</span>
          <span className="text-secondary text-xs font-mono">• 6 Architecture Tracks</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Mobile &amp; React Native <span className="text-accent">Architect Interview Playbook</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed max-w-3xl">
          An exhaustive, under-the-hood reference guide for senior, staff, and principal mobile engineering interviews.
          Each question includes deep C++ and memory mechanics, verbatim verbal scripts, production code, and amateur traps to avoid.
        </p>

        {/* Search & Stats Bar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-8 relative">
            <Search className="w-4 h-4 text-secondary absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search concepts (e.g. JSI, Hermes, FlashList, ANR, MMKV, WebSockets, CRDTs)..."
              className="w-full pl-10 pr-4 py-2.5 bg-surface border border-border rounded-xl text-sm text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-secondary hover:text-primary"
              >
                Clear
              </button>
            )}
          </div>
          <div className="md:col-span-4 flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={expandAll}
              className="text-xs h-9 font-mono"
            >
              Expand All
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={collapseAll}
              className="text-xs h-9 font-mono"
            >
              Collapse All
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-border/50">
          <button
            onClick={() => setSelectedSection("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedSection === "all"
                ? "bg-accent text-accent-foreground font-bold shadow-sm"
                : "bg-surface text-secondary hover:text-primary border border-border"
            }`}
          >
            All Tracks ({allQuestions.length})
          </button>
          {MASTERCLASS_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setSelectedSection(sec.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-1.5 ${
                selectedSection === sec.id
                  ? "bg-accent text-accent-foreground font-bold shadow-sm"
                  : "bg-surface text-secondary hover:text-primary border border-border"
              }`}
            >
              {sec.shortTitle} ({sec.count})
            </button>
          ))}
        </div>
      </header>

      {/* Main Q&A Content */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-6">
        <div className="flex items-center justify-between text-xs font-mono text-secondary pb-2">
          <span>Showing {filteredQuestions.length} of {allQuestions.length} questions</span>
          {searchQuery && <span>Filtered by: &quot;{searchQuery}&quot;</span>}
        </div>

        {filteredQuestions.length === 0 ? (
          <Card className="p-12 text-center bg-surface border-border">
            <p className="text-secondary text-sm">No interview questions matched your query.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearchQuery("");
                setSelectedSection("all");
              }}
              className="mt-4 text-xs font-mono"
            >
              Reset Filters
            </Button>
          </Card>
        ) : (
          filteredQuestions.map((item) => {
            const isExpanded = expandedCards[item.id] !== false; // Default expanded for great readability

            return (
              <Card
                key={item.id}
                id={item.id}
                className="bg-surface/80 border-border overflow-hidden transition-all duration-200 hover:border-accent/40"
              >
                {/* Question Header */}
                <div
                  onClick={() => toggleCard(item.id)}
                  className="p-5 md:p-6 cursor-pointer flex items-start justify-between gap-4 select-none hover:bg-surface/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="bg-accent/15 border-accent/40 text-accent font-mono font-bold text-xs">
                        {item.number}
                      </Badge>
                      <Badge variant="secondary" className="text-xs font-mono">
                        {item.category}
                      </Badge>
                      <Badge variant="outline" className="border-border text-secondary text-xs font-mono">
                        {item.difficulty}
                      </Badge>
                    </div>
                    <h2 className="text-lg md:text-xl font-bold text-primary leading-snug">
                      {item.question}
                    </h2>
                  </div>
                  <button
                    aria-label="Toggle Question Details"
                    className="p-1 rounded-lg text-secondary hover:text-primary shrink-0 mt-1"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-accent" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-secondary" />
                    )}
                  </button>
                </div>

                {/* Collapsible Details */}
                {isExpanded && (
                  <div className="px-5 md:px-6 pb-6 pt-2 border-t border-border/40 space-y-6">
                    {/* 1. Deep Technical Explanation */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-accent font-semibold uppercase tracking-wider">
                        <Cpu className="w-4 h-4 text-accent" />
                        <span>1. Deep Technical Architecture &amp; Mechanics</span>
                      </div>
                      <div className="text-secondary text-sm leading-relaxed whitespace-pre-line pl-4 border-l-2 border-accent/40">
                        {item.deepDive}
                      </div>
                    </div>

                    {/* 2. Senior Developer Spoken Answer */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                        <MessageSquare className="w-4 h-4 text-emerald-400" />
                        <span>2. Senior Developer Spoken Answer (Verbatim Script)</span>
                      </div>
                      <div className="p-4 md:p-5 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-primary text-sm leading-relaxed font-serif italic relative">
                        <span className="text-2xl text-emerald-400/40 font-mono absolute top-2 left-3 leading-none">&ldquo;</span>
                        <div className="pl-4 whitespace-pre-line">
                          {item.spokenAnswer}
                        </div>
                        <span className="text-2xl text-emerald-400/40 font-mono inline leading-none">&rdquo;</span>
                      </div>
                    </div>

                    {/* 3. Production Code Snippet or Architectural Breakdown */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-mono text-sky-400 font-semibold uppercase tracking-wider">
                          <Terminal className="w-4 h-4 text-sky-400" />
                          <span>3. Production Code or Architectural Breakdown</span>
                        </div>
                        <button
                          onClick={() => copyToClipboard(item.codeSnippet, item.id)}
                          className="flex items-center gap-1.5 text-xs font-mono text-secondary hover:text-accent transition-colors"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 rounded-xl bg-black/60 border border-border text-sky-200/90 text-xs font-mono overflow-x-auto leading-relaxed">
                        <code>{item.codeSnippet}</code>
                      </pre>
                    </div>

                    {/* 4. Amateur Traps to Avoid */}
                    <div className="space-y-2">
                      <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 text-rose-200 text-xs flex items-start gap-3">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <strong className="font-semibold text-rose-300 font-mono block">
                            Amateur Trap to Avoid in Interviews:
                          </strong>
                          <span className="leading-relaxed block text-rose-200/90">
                            {item.trap}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </main>

      {/* Footer Navigation */}
      <footer className="max-w-5xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
        <Link href="/prep/reading/ai">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: AI Masterclass
          </Button>
        </Link>
        <Link href="/prep/reading/coding-patterns">
          <Button variant="primary" size="sm">
            Next: Coding Patterns &amp; Algorithms <ArrowLeft className="w-4 h-4 ml-1.5 rotate-180" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
