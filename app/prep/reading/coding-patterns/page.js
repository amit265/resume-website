"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  Copy,
  Check,
  Terminal,
  FileCode,
  CheckCircle2,
  Layers,
  Cpu,
  Sparkles,
  Search,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Flame,
  BookmarkCheck,
  Zap,
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

const SECTIONS = [
  { id: "all", label: "All Topics" },
  { id: "polyfills", label: "1. JS Polyfills (10)" },
  { id: "dsa", label: "2. Core DSA Patterns (8)" },
  { id: "strategy", label: "3. Interview Framework" },
];

const CODE_PATTERNS = [
  // SECTION 1: POLYFILLS & RUNTIME PRIMITIVES
  {
    id: "debounce",
    category: "polyfills",
    title: "1. Debounce from Scratch (Leading, Trailing, Cancel, Flush)",
    subtitle: "The gold standard machine coding problem for mobile search and gesture throttling",
    complexity: { time: "O(1)", space: "O(1)" },
    tags: ["Rate Limiting", "Closures", "Timers", "Leading Edge"],
    desc: "Delays invoking func until after wait milliseconds have elapsed since the last time it was invoked. Features immediate execution (leading edge), manual cancellation for unmounting, and flush to execute pending executions immediately.",
    realWorld: "Mobile search-as-you-type inputs and Google Maps pan/drag viewport query updates.",
    code: `function debounce(func, wait, immediate = false) {
  let timerId = null;
  let lastArgs = null;
  let lastThis = null;
  let result;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    const callNow = immediate && !timerId;

    if (timerId) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      timerId = null;
      if (!immediate) {
        result = func.apply(lastThis, lastArgs);
      }
    }, wait);

    if (callNow) {
      result = func.apply(lastThis, lastArgs);
    }

    return result;
  }

  // Cancel pending timer (crucial for React/React Native unmount cleanup)
  debounced.cancel = function () {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    lastArgs = null;
    lastThis = null;
  };

  // Immediately execute pending function call if one is queued
  debounced.flush = function () {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
      result = func.apply(lastThis, lastArgs);
      lastArgs = null;
      lastThis = null;
    }
    return result;
  };

  return debounced;
}

// Example Usage:
// const search = debounce((query) => api.search(query), 300);
// search("re");
// search("react");
// search.flush(); // Forces instant execution with "react"`,
    walkthrough: [
      "Timer IDs & Closure State: timerId, lastArgs, and lastThis persist in the closure across consecutive calls.",
      "this Context Binding: Using func.apply(lastThis, lastArgs) ensures callbacks attached to DOM nodes or class instances retain their proper contextual binding.",
      "Immediate (Leading Edge): When immediate is true, func executes on the rising edge. The timer then acts as a cooldown period before another leading call is permitted.",
      "cancel() Method: Clears pending timers. Always call this inside useEffect cleanup return functions to avoid updating state on unmounted React Native screens.",
      "flush() Method: Immediately executes any waiting invocation with the latest stored arguments, for example when user hits the Enter or Submit button before debounce time lapses."
    ],
    edgeCases: [
      "Rapid successive calls: Each new call cancels previous timer, pushing execution forward.",
      "Component unmounting: Without cancel(), setTimeout fires against unmounted components causing memory leaks.",
      "Function arguments preservation: Storing lastArgs ensures the eventual execution receives the most recent payload."
    ]
  },
  {
    id: "throttle",
    category: "polyfills",
    title: "2. Throttle from Scratch (Leading & Trailing Edge Support)",
    subtitle: "Guarantees execution at most once per interval while keeping the latest arguments",
    complexity: { time: "O(1)", space: "O(1)" },
    tags: ["Rate Limiting", "Scroll Listeners", "Gestures", "60 FPS"],
    desc: "Limits function execution to at most once per wait window. Fully supports both leading edge execution and trailing edge guarantee to ensure the final state is never dropped.",
    realWorld: "60 FPS touch move handlers, scroll velocity monitors, and resize calculations.",
    code: `function throttle(func, wait, options = { leading: true, trailing: true }) {
  let timerId = null;
  let lastArgs = null;
  let lastThis = null;
  let lastCallTime = 0;
  let result;

  const leading = options.leading !== false;
  const trailing = options.trailing !== false;

  function throttled(...args) {
    const now = Date.now();
    lastArgs = args;
    lastThis = this;

    // First call without prior execution
    if (!lastCallTime && !leading) {
      lastCallTime = now;
    }

    const remaining = wait - (now - lastCallTime);

    // If wait time expired or system clock was adjusted backwards
    if (remaining <= 0 || remaining > wait) {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      lastCallTime = now;
      result = func.apply(lastThis, lastArgs);
      lastArgs = null;
      lastThis = null;
    } else if (!timerId && trailing) {
      // Schedule trailing invocation for remaining duration
      timerId = setTimeout(() => {
        lastCallTime = leading ? Date.now() : 0;
        timerId = null;
        result = func.apply(lastThis, lastArgs);
        lastArgs = null;
        lastThis = null;
      }, remaining);
    }

    return result;
  }

  throttled.cancel = function () {
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    lastCallTime = 0;
    lastArgs = null;
    lastThis = null;
  };

  return throttled;
}

// Example Usage:
// const onScroll = throttle((offset) => updateScrollIndicator(offset), 16);`,
    walkthrough: [
      "Timestamp Delta vs Timer: Tracks elapsed time via remaining = wait - (now - lastCallTime) to evaluate whether a cycle has concluded.",
      "Leading Edge: If remaining <= 0, executes immediately and resets the clock.",
      "Trailing Edge Guarantee: If events arrive during the cooldown, a timer is scheduled for remaining milliseconds, firing with the freshest arguments.",
      "Cancelling: Wipes timerId and resets lastCallTime to zero, restoring initial state."
    ],
    edgeCases: [
      "leading: false and trailing: false: Both cannot be false simultaneously; one edge must execute.",
      "Rapid bursts during cooldown: Subsequent arguments overwrite lastArgs so the trailing execution receives the very latest values."
    ]
  },
  {
    id: "promise-all",
    category: "polyfills",
    title: "3. Custom Promise.all (Fail-Fast & Non-Promise Support)",
    subtitle: "Complete polyfill handling async order, empty iterables, and fail-fast rejection",
    complexity: { time: "O(N)", space: "O(N)" },
    tags: ["Promises", "Async", "Concurrency", "Fail-Fast"],
    desc: "Returns a single Promise that resolves to an array of results when all input promises have resolved, or rejects immediately with the reason of the first rejected promise.",
    realWorld: "Parallel mobile screen bootstrap (loading user profile, wallet balance, and config simultaneously).",
    code: `function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    // 1. Handle non-iterable or null inputs
    if (iterable == null || typeof iterable[Symbol.iterator] !== "function") {
      return reject(new TypeError("Argument must be iterable"));
    }

    const items = Array.from(iterable);
    const total = items.length;

    // 2. Empty array edge case resolves synchronously to empty array
    if (total === 0) {
      return resolve([]);
    }

    const results = new Array(total);
    let completedCount = 0;
    let isSettled = false;

    items.forEach((item, index) => {
      // 3. Wrap item in Promise.resolve to handle primitive/non-promise values
      Promise.resolve(item).then(
        (value) => {
          if (isSettled) return;
          results[index] = value; // Preserves original input order
          completedCount += 1;

          if (completedCount === total) {
            isSettled = true;
            resolve(results);
          }
        },
        (error) => {
          if (isSettled) return;
          isSettled = true;
          reject(error); // Fail-fast on first rejection
        }
      );
    });
  });
}

// Test Verification:
// promiseAll([1, Promise.resolve(2), Promise.resolve(3)]).then(console.log); // [1, 2, 3]`,
    walkthrough: [
      "Order Preservation: Results are placed at results[index], ensuring return values match input positioning regardless of resolution speed.",
      "Count Synchronization: Must maintain completedCount integer. Checking results.length === total is an anti-pattern because setting results[4] in a length-5 array instantly expands array length.",
      "Promise.resolve Wrapping: Handles bare primitives (numbers, objects, null) without error.",
      "Fail-Fast Rejection: The first rejection triggers reject(error) and sets isSettled flag to ignore subsequent resolutions."
    ],
    edgeCases: [
      "Empty Iterable: Must resolve with [] immediately.",
      "Non-promise values in list: Handled via Promise.resolve(item).",
      "Late rejections after first failure: Discarded using boolean settlement flag."
    ]
  },
  {
    id: "promise-allsettled",
    category: "polyfills",
    title: "4. Custom Promise.allSettled (Resilient Multi-Task Settlement)",
    subtitle: "Waits for all promises to settle without ever rejecting",
    complexity: { time: "O(N)", space: "O(N)" },
    tags: ["Promises", "Async", "Resilience", "Error Handling"],
    desc: "Returns a promise that resolves after all given promises have either fulfilled or rejected, with an array of objects describing the outcome of each promise.",
    realWorld: "Mobile dashboard widgets where failure in news feed must not hide user account balance.",
    code: `function promiseAllSettled(iterable) {
  return new Promise((resolve, reject) => {
    if (iterable == null || typeof iterable[Symbol.iterator] !== "function") {
      return reject(new TypeError("Argument must be iterable"));
    }

    const items = Array.from(iterable);
    const total = items.length;

    if (total === 0) {
      return resolve([]);
    }

    const results = new Array(total);
    let settledCount = 0;

    items.forEach((item, index) => {
      Promise.resolve(item).then(
        (value) => {
          results[index] = { status: "fulfilled", value };
          settledCount += 1;
          if (settledCount === total) {
            resolve(results);
          }
        },
        (reason) => {
          results[index] = { status: "rejected", reason };
          settledCount += 1;
          if (settledCount === total) {
            resolve(results);
          }
        }
      );
    });
  });
}

// Example Output:
// [{ status: "fulfilled", value: 42 }, { status: "rejected", reason: Error("Network") }]`,
    walkthrough: [
      "Zero Rejection Guarantee: The outer promise NEVER rejects, even if every individual sub-promise rejects.",
      "Uniform Settlement Object: Every element conforms to { status: 'fulfilled', value } or { status: 'rejected', reason }.",
      "Completion Counter: settledCount tracks total resolved plus rejected events until total is reached."
    ],
    edgeCases: [
      "All promises reject: Still resolves successfully with array of rejection descriptor objects.",
      "Empty array input: Resolves immediately to []."
    ]
  },
  {
    id: "promise-race-any",
    category: "polyfills",
    title: "5. Custom Promise.race & Promise.any (AggregateError)",
    subtitle: "Understanding first-to-settle vs first-to-fulfill semantics",
    complexity: { time: "O(1) best case", space: "O(N)" },
    tags: ["Promises", "Async", "AggregateError", "Timeouts"],
    desc: "Promise.race settles as soon as ANY promise settles (resolves or rejects). Promise.any resolves as soon as ANY promise fulfills; it only rejects if ALL promises reject, throwing an AggregateError.",
    realWorld: "Promise.race for network request timeouts. Promise.any for multi-CDN fallback image fetching.",
    code: `// Promise.race: Settles on the first settlement (fulfill OR reject)
function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    if (iterable == null || typeof iterable[Symbol.iterator] !== "function") {
      return reject(new TypeError("Argument must be iterable"));
    }

    for (const item of iterable) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

// Promise.any: Settles on the first fulfillment; rejects only when ALL reject
function promiseAny(iterable) {
  return new Promise((resolve, reject) => {
    if (iterable == null || typeof iterable[Symbol.iterator] !== "function") {
      return reject(new TypeError("Argument must be iterable"));
    }

    const items = Array.from(iterable);
    const total = items.length;

    if (total === 0) {
      return reject(new AggregateError([], "All promises were rejected"));
    }

    const errors = new Array(total);
    let rejectedCount = 0;

    items.forEach((item, index) => {
      Promise.resolve(item).then(
        (value) => {
          resolve(value); // First fulfillment resolves the outer promise
        },
        (error) => {
          errors[index] = error;
          rejectedCount += 1;
          if (rejectedCount === total) {
            reject(new AggregateError(errors, "All promises were rejected"));
          }
        }
      );
    });
  });
}`,
    walkthrough: [
      "Race vs Any: Race responds to the fastest action regardless of outcome. Any actively filters out rejections in pursuit of success.",
      "AggregateError: When all promises reject in Promise.any, it instantiates an AggregateError carrying the collected errors array.",
      "Empty Array Difference: Promise.race([]) stays pending forever according to spec. Promise.any([]) rejects immediately with AggregateError."
    ],
    edgeCases: [
      "Fast rejection in race: Causes immediate outer rejection.",
      "Fast rejection in any: Silently accumulated; waits for another candidate to fulfill."
    ]
  },
  {
    id: "p-limit",
    category: "polyfills",
    title: "6. Async Concurrency Queue (p-limit / Task Pool)",
    subtitle: "Limiting concurrent asynchronous operations to N simultaneous tasks",
    complexity: { time: "O(N)", space: "O(Queue Size)" },
    tags: ["Concurrency", "Rate Limiting", "Task Queue", "Networking"],
    desc: "Executes asynchronous promise-returning functions with bounded concurrency. Queues pending tasks and executes next in line as running promises finish.",
    realWorld: "Mobile background batch photo upload to S3/Firebase without choking radio bandwidth or hitting HTTP 429.",
    code: `function pLimit(concurrency) {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new TypeError("Concurrency limit must be an integer >= 1");
  }

  const queue = [];
  let activeCount = 0;

  const next = () => {
    activeCount -= 1;
    if (queue.length > 0) {
      const nextTask = queue.shift();
      nextTask();
    }
  };

  const run = (fn, ...args) => {
    return new Promise((resolve, reject) => {
      const execute = () => {
        activeCount += 1;
        try {
          Promise.resolve(fn(...args))
            .then(resolve)
            .catch(reject)
            .finally(next);
        } catch (syncError) {
          reject(syncError);
          next();
        }
      };

      if (activeCount < concurrency) {
        execute();
      } else {
        queue.push(execute);
      }
    });
  };

  run.activeCount = () => activeCount;
  run.pendingCount = () => queue.length;
  run.clearQueue = () => { queue.length = 0; };

  return run;
}

// Example Usage:
// const limit = pLimit(3); // Max 3 concurrent requests
// const uploadTasks = images.map(img => limit(() => uploadImage(img)));
// Promise.all(uploadTasks).then(console.log);`,
    walkthrough: [
      "Bounded Execution Window: Maintains activeCount <= concurrency at all times.",
      "Caller Return Order: Each call to run returns its own Promise, allowing callers to use Promise.all or await individually while concurrency is bounded.",
      "Queue Drain Cycle: finally(next) guarantees the queue progresses whether a task succeeds or fails."
    ],
    edgeCases: [
      "Synchronous exceptions inside fn: Caught in try/catch block to prevent freezing the queue.",
      "Zero or negative concurrency: Throws descriptive TypeError at instantiation."
    ]
  },
  {
    id: "array-polyfills",
    category: "polyfills",
    title: "7. Functional Array Polyfills (myMap, myFilter, myReduce, myFlat)",
    subtitle: "Spec-compliant implementations with sparse array and prototype handling",
    complexity: { time: "O(N)", space: "O(N)" },
    tags: ["Prototypes", "Sparse Arrays", "Functional", "this Context"],
    desc: "Production-grade polyfills adhering to ECMAScript standard behaviors, including thisArg binding, sparse array skipping (i in this), and recursive flattening.",
    realWorld: "Legacy WebView environments and micro-optimizations in custom JavaScript runtimes.",
    code: `// 1. Array.prototype.myMap
Array.prototype.myMap = function (callback, thisArg) {
  if (this == null) throw new TypeError("Cannot read property of null or undefined");
  if (typeof callback !== "function") throw new TypeError(callback + " is not a function");

  const O = Object(this);
  const len = O.length >>> 0;
  const result = new Array(len);

  for (let i = 0; i < len; i++) {
    // Sparse array check: skip holes like [1, , 3]
    if (i in O) {
      result[i] = callback.call(thisArg, O[i], i, O);
    }
  }
  return result;
};

// 2. Array.prototype.myFilter
Array.prototype.myFilter = function (callback, thisArg) {
  if (this == null) throw new TypeError("Cannot read property of null or undefined");
  if (typeof callback !== "function") throw new TypeError(callback + " is not a function");

  const O = Object(this);
  const len = O.length >>> 0;
  const result = [];

  for (let i = 0; i < len; i++) {
    if (i in O && Boolean(callback.call(thisArg, O[i], i, O))) {
      result.push(O[i]);
    }
  }
  return result;
};

// 3. Array.prototype.myReduce
Array.prototype.myReduce = function (callback, initialValue) {
  if (this == null) throw new TypeError("Cannot read property of null or undefined");
  if (typeof callback !== "function") throw new TypeError(callback + " is not a function");

  const O = Object(this);
  const len = O.length >>> 0;
  let k = 0;
  let accumulator;

  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    // Find first non-empty index
    let kPresent = false;
    while (k < len && !kPresent) {
      if (k in O) {
        accumulator = O[k];
        kPresent = true;
      }
      k++;
    }
    if (!kPresent) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
  }

  for (; k < len; k++) {
    if (k in O) {
      accumulator = callback(accumulator, O[k], k, O);
    }
  }
  return accumulator;
};

// 4. Array.prototype.myFlat
Array.prototype.myFlat = function (depth = 1) {
  if (this == null) throw new TypeError("Cannot read property of null or undefined");
  const O = Object(this);
  const maxDepth = Math.floor(depth) || 0;
  const result = [];

  function flatten(arr, currentDepth) {
    for (let i = 0; i < arr.length; i++) {
      if (i in arr) {
        const val = arr[i];
        if (Array.isArray(val) && currentDepth < maxDepth) {
          flatten(val, currentDepth + 1);
        } else {
          result.push(val);
        }
      }
    }
  }

  flatten(O, 0);
  return result;
};`,
    walkthrough: [
      "Sparse Array Holes: Checked via i in O. An array with holes like [1, , 3] skips index 1 rather than passing undefined.",
      "Unsigned 32-bit Shift: O.length >>> 0 safely converts lengths to valid non-negative integer bounds.",
      "myReduce Accumulator Initializer: If no initialValue is provided, the first occupied index becomes the accumulator. Reduces on empty arrays without initialValue throw TypeError.",
      "Configurable Flattening: myFlat accurately tracks current recursion depth against maxDepth."
    ],
    edgeCases: [
      "Calling reduce on [] with no initial value: Throws TypeError.",
      "Array with empty slots: Handled safely without invoking callback on holes."
    ]
  },
  {
    id: "deep-clone",
    category: "polyfills",
    title: "8. Deep Clone from Scratch (Circular References & Dates)",
    subtitle: "Complete object cloner handling WeakMap cycles, Date, RegExp, and Symbols",
    complexity: { time: "O(V + E)", space: "O(V)" },
    tags: ["Recursion", "WeakMap", "Data Structures", "Immutability"],
    desc: "Creates a deep copy of complex nested structures. Handles circular references, Arrays, Dates, RegExps, Maps, Sets, and Symbol properties without infinite recursion.",
    realWorld: "State snapshotting, offline mutation rollback, and Redux deep state isolation.",
    code: `function deepClone(value, seen = new WeakMap()) {
  // 1. Primitive types and functions (returned as-is)
  if (value === null || typeof value !== "object") {
    return value;
  }

  // 2. Circular reference resolution via WeakMap
  if (seen.has(value)) {
    return seen.get(value);
  }

  // 3. Date instances
  if (value instanceof Date) {
    return new Date(value.getTime());
  }

  // 4. RegExp instances
  if (value instanceof RegExp) {
    return new RegExp(value.source, value.flags);
  }

  // 5. Map instances
  if (value instanceof Map) {
    const copyMap = new Map();
    seen.set(value, copyMap);
    value.forEach((v, k) => {
      copyMap.set(deepClone(k, seen), deepClone(v, seen));
    });
    return copyMap;
  }

  // 6. Set instances
  if (value instanceof Set) {
    const copySet = new Set();
    seen.set(value, copySet);
    value.forEach((v) => {
      copySet.add(deepClone(v, seen));
    });
    return copySet;
  }

  // 7. Array instances
  if (Array.isArray(value)) {
    const copyArr = [];
    seen.set(value, copyArr);
    for (let i = 0; i < value.length; i++) {
      copyArr[i] = deepClone(value[i], seen);
    }
    return copyArr;
  }

  // 8. Plain Object and custom prototypes
  const proto = Object.getPrototypeOf(value);
  const copyObj = Object.create(proto);
  seen.set(value, copyObj);

  // Copy own enumerable properties and Symbol keys
  const keys = [...Object.keys(value), ...Object.getOwnPropertySymbols(value)];
  for (const key of keys) {
    copyObj[key] = deepClone(value[key], seen);
  }

  return copyObj;
}

// Verification:
// const a = { name: "Root" };
// a.self = a; // Circular
// const cloned = deepClone(a);
// cloned.self === cloned; // true (deeply cloned and circularity intact)`,
    walkthrough: [
      "WeakMap Cache: WeakMap tracks object references. When an object is re-encountered, the cached clone is returned immediately, breaking recursion loops.",
      "Preserving Prototypes: Object.create(Object.getPrototypeOf(value)) maintains inherited class methods.",
      "Symbol Support: Object.getOwnPropertySymbols captures non-string unique object keys.",
      "Date & RegExp Clones: Explicitly constructed using underlying timestamps and regex flags."
    ],
    edgeCases: [
      "Self-referencing cyclic objects: Handled safely by seen cache.",
      "Objects with Symbol keys: Preserved via getOwnPropertySymbols."
    ]
  },
  {
    id: "event-emitter",
    category: "polyfills",
    title: "9. Typed Event Emitter / Pub-Sub Engine (Memory Leak Guarded)",
    subtitle: "Custom publish-subscribe engine with once handlers and leak prevention",
    complexity: { time: "O(1) on, O(K) emit", space: "O(Listeners)" },
    tags: ["Pub-Sub", "Architecture", "Memory Management", "Events"],
    desc: "Robust event emitter facilitating decoupled cross-component communication. Features listener snapshot slicing during emit, once wrappers, and listener thresholds.",
    realWorld: "Global audio player state, offline sync status broadcaster, and WebSocket event routers.",
    code: `class EventEmitter {
  constructor(maxListeners = 10) {
    this.events = new Map();
    this.maxListeners = maxListeners;
  }

  on(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    const listeners = this.events.get(event);
    if (listeners.length >= this.maxListeners) {
      console.warn("Possible memory leak: event '" + String(event) + "' exceeded " + this.maxListeners + " listeners.");
    }
    listeners.push(listener);
    return this;
  }

  off(event, listener) {
    if (!this.events.has(event)) return this;
    const listeners = this.events.get(event);
    const filtered = listeners.filter((fn) => fn !== listener && fn.originalListener !== listener);
    
    // Clean up empty event entries to prevent memory retention
    if (filtered.length === 0) {
      this.events.delete(event);
    } else {
      this.events.set(event, filtered);
    }
    return this;
  }

  emit(event, ...args) {
    if (!this.events.has(event)) return false;
    // Slice copy avoids skipping when listeners modify array during emit
    const listeners = this.events.get(event).slice();
    for (const listener of listeners) {
      listener.apply(this, args);
    }
    return true;
  }

  once(event, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }
    const onceWrapper = (...args) => {
      this.off(event, onceWrapper);
      listener.apply(this, args);
    };
    onceWrapper.originalListener = listener;
    this.on(event, onceWrapper);
    return this;
  }

  listenerCount(event) {
    return this.events.has(event) ? this.events.get(event).length : 0;
  }

  removeAllListeners(event) {
    if (event) {
      this.events.delete(event);
    } else {
      this.events.clear();
    }
    return this;
  }
}`,
    walkthrough: [
      "Snapshot Slicing: listeners.slice() creates an execution snapshot. If a listener invokes off() inside emit(), remaining listeners still execute correctly.",
      "originalListener Marker: Stores original callback reference on onceWrapper so off(event, originalFn) works seamlessly.",
      "Memory Hygiene: Deleting keys when the listeners array drops to zero prevents Map size leakage.",
      "Warning Threshold: Alerts developers when listener counts exceed safe limits (often caused by missing useEffect cleanup)."
    ],
    edgeCases: [
      "Unsubscribing a once listener before trigger: Handled via originalListener comparison.",
      "Emitting to non-existent event: Safely returns false without throwing."
    ]
  },
  {
    id: "lru-cache",
    category: "polyfills",
    title: "10. LRU Cache (Least Recently Used) with O(1) Operations",
    subtitle: "Doubly Linked List and Hash Map implementation for optimal cache eviction",
    complexity: { time: "O(1) get & put", space: "O(Capacity)" },
    tags: ["Data Structures", "Linked Lists", "Caching", "O(1) Access"],
    desc: "Cache with fixed capacity that evicts the least recently accessed item when full. Delivers strict O(1) get and O(1) put via Doubly Linked List and Map pointers.",
    realWorld: "In-memory image avatar cache in React Native FlatLists, recent search query buffers.",
    code: `class DListNode {
  constructor(key = null, val = null) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    if (capacity <= 0) throw new Error("Capacity must be greater than 0");
    this.capacity = capacity;
    this.cache = new Map(); // key -> DListNode

    // Sentinel dummy head and tail nodes eliminate null edge checks
    this.head = new DListNode();
    this.tail = new DListNode();
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addNodeToHead(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  _moveToHead(node) {
    this._removeNode(node);
    this._addNodeToHead(node);
  }

  _popTail() {
    const lruNode = this.tail.prev;
    this._removeNode(lruNode);
    return lruNode;
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const node = this.cache.get(key);
    this._moveToHead(node); // Mark as most recently used
    return node.val;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      const node = this.cache.get(key);
      node.val = value;
      this._moveToHead(node);
    } else {
      const newNode = new DListNode(key, value);
      this.cache.set(key, newNode);
      this._addNodeToHead(newNode);

      if (this.cache.size > this.capacity) {
        const evicted = this._popTail();
        this.cache.delete(evicted.key);
      }
    }
  }
}`,
    walkthrough: [
      "Why Doubly Linked List: Arrays require O(N) shifts when items move. Doubly linked lists permit O(1) node detachment and insertion when a pointer is known.",
      "Map Synergy: Map stores key -> Node references, providing instant O(1) pointer retrieval for any key.",
      "Sentinel Boundaries: Dummy head and tail nodes avoid tedious head/tail null checks during pointer updates."
    ],
    edgeCases: [
      "Updating existing key: Updates value and promotes to head without increasing size count.",
      "Evicting when capacity is 1: Evicts head/tail cleanly without breaking pointers."
    ]
  },

  // SECTION 2: CORE DSA PATTERNS FOR MOBILE & FRONTEND
  {
    id: "two-pointers",
    category: "dsa",
    title: "1. Two Pointers Pattern: Container With Most Water & 3Sum",
    subtitle: "Optimal linear traversals for sorted arrays, palindromes, and area maximization",
    complexity: { time: "O(N) to O(N^2)", space: "O(1) Aux" },
    tags: ["Two Pointers", "Sorting", "LeetCode #11", "LeetCode #15"],
    desc: "Uses two pointer indices converging from opposite ends or moving at coordinated paces to eliminate nested brute-force loops.",
    realWorld: "Bidirectional list matching, sorted filter merging, and gesture boundary checks.",
    code: `// Problem 1: Container With Most Water (LeetCode #11)
// Time: O(N), Space: O(1)
function maxArea(height) {
  let maxWater = 0;
  let left = 0;
  let right = height.length - 1;

  while (left < right) {
    const width = right - left;
    const h = Math.min(height[left], height[right]);
    maxWater = Math.max(maxWater, width * h);

    // Mathematical intuition: Moving the taller wall can never increase area
    // because width always shrinks and height is bottlenecked by shorter wall.
    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}

// Problem 2: 3Sum (LeetCode #15)
// Time: O(N^2), Space: O(1) auxiliary
function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const triplets = [];

  for (let i = 0; i < nums.length - 2; i++) {
    // Skip duplicate elements for the anchor pointer
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    if (nums[i] > 0) break; // Smallest number > 0 cannot sum to 0

    let left = i + 1;
    let right = nums.length - 1;

    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];

      if (sum === 0) {
        triplets.push([nums[i], nums[left], nums[right]]);
        left++;
        right--;

        // Skip subsequent duplicates for left and right
        while (left < right && nums[left] === nums[left - 1]) left++;
        while (left < right && nums[right] === nums[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return triplets;
}`,
    walkthrough: [
      "Container Invariant: Moving the pointer with lesser height is the only move that can potentially discover a taller wall to offset decreasing width.",
      "3Sum Duplicate Elimination: Sorting in advance enables skipping duplicate values with while loops for both anchor i and pointers left and right.",
      "Early Termination: In 3Sum, if nums[i] > 0 in a sorted array, no positive combination can ever sum to zero."
    ],
    edgeCases: [
      "All duplicate numbers in 3Sum: Properly filtered without Set overhead.",
      "Monotonically increasing heights in Container: Left pointer slides through in linear time."
    ]
  },
  {
    id: "sliding-window",
    category: "dsa",
    title: "2. Sliding Window Pattern: Fixed vs Dynamic & Minimum Substring",
    subtitle: "Converts O(N^2) subarray problems into linear O(N) by expanding and contracting bounds",
    complexity: { time: "O(N)", space: "O(K)" },
    tags: ["Sliding Window", "Substrings", "Frequency Map", "LeetCode #3", "LeetCode #76"],
    desc: "Fixed windows maintain constant width K. Dynamic windows expand the right boundary to satisfy a condition, then contract the left boundary to find optimal minimals.",
    realWorld: "Real-time network telemetry rolling averages, token bucket rate limiters, text substring search.",
    code: `// Problem 1: Longest Substring Without Repeating Characters (LeetCode #3)
// Time: O(N), Space: O(min(N, Alphabet))
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let maxLen = 0;
  let left = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];
    if (lastSeen.has(char) && lastSeen.get(char) >= left) {
      // Jump left boundary past the duplicate occurrence
      left = lastSeen.get(char) + 1;
    }
    lastSeen.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}

// Problem 2: Minimum Window Substring (LeetCode #76)
// Time: O(N + M), Space: O(Characters)
function minWindow(s, t) {
  if (!s || !t || s.length < t.length) return "";

  const targetFreq = new Map();
  for (const ch of t) targetFreq.set(ch, (targetFreq.get(ch) || 0) + 1);

  const windowFreq = new Map();
  let required = targetFreq.size;
  let formed = 0;
  let left = 0;
  let minLen = Infinity;
  let minStart = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    windowFreq.set(ch, (windowFreq.get(ch) || 0) + 1);

    if (targetFreq.has(ch) && windowFreq.get(ch) === targetFreq.get(ch)) {
      formed++;
    }

    // Contract window from left while all characters are satisfied
    while (left <= right && formed === required) {
      if (right - left + 1 < minLen) {
        minLen = right - left + 1;
        minStart = left;
      }
      const leftChar = s[left];
      windowFreq.set(leftChar, windowFreq.get(leftChar) - 1);
      if (targetFreq.has(leftChar) && windowFreq.get(leftChar) < targetFreq.get(leftChar)) {
        formed--;
      }
      left++;
    }
  }

  return minLen === Infinity ? "" : s.substring(minStart, minStart + minLen);
}`,
    walkthrough: [
      "Index Jump Optimization: Storing char -> lastIndex in a Map allows left pointer to skip directly past duplicates rather than incrementing one by one.",
      "Frequency Match Count: Tracking formed count matches required distinct character counts in O(1) without comparing entire Maps on each step.",
      "Contracting Invariant: The left pointer advances until the window ceases to be valid, recording the minimum length found."
    ],
    edgeCases: [
      "Empty strings or target longer than source: Immediate early return.",
      "String with all identical characters: Dynamic window updates boundaries gracefully."
    ]
  },
  {
    id: "fast-slow-pointers",
    category: "dsa",
    title: "3. Fast & Slow Pointers: Floyd's Cycle Detection & Middle Node",
    subtitle: "Tortoise and Hare algorithm for linked lists, state loops, and middle pivots",
    complexity: { time: "O(N)", space: "O(1)" },
    tags: ["Linked List", "Cycle Detection", "Floyd's", "LeetCode #141", "LeetCode #142"],
    desc: "Moves two pointers at differing speeds (1 step vs 2 steps). If a loop exists, the fast pointer is mathematically guaranteed to lap the slow pointer inside the cycle.",
    realWorld: "Circular navigation route loop detection, infinite scroll feed midpoints, state machine deadlock detection.",
    code: `// Problem 1: Linked List Cycle Detection & Entry Node (LeetCode #141 & #142)
function detectCycle(head) {
  if (!head || !head.next) return null;
  let slow = head;
  let fast = head;
  let hasCycle = false;

  // Phase 1: Determine if cycle exists
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      hasCycle = true;
      break;
    }
  }

  if (!hasCycle) return null;

  // Phase 2: Find cycle start node
  // Mathematical proof: Distance from head to cycle entrance equals
  // distance from collision meeting point to cycle entrance.
  let ptr1 = head;
  let ptr2 = slow;
  while (ptr1 !== ptr2) {
    ptr1 = ptr1.next;
    ptr2 = ptr2.next;
  }

  return ptr1; // Cycle entrance node
}

// Problem 2: Find Middle Node of Linked List (LeetCode #876)
function middleNode(head) {
  let slow = head;
  let fast = head;

  // When fast reaches end, slow is at exact midpoint
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  return slow;
}`,
    walkthrough: [
      "Relative Speed Delta: The fast pointer gains exactly 1 step on the slow pointer per iteration. In a loop of length L, they will meet in at most L steps.",
      "Phase 2 Mathematical Symmetry: If distance from head to cycle entrance is D, and meeting point is at (C - D) from entrance, marching both from head and meeting point at speed 1 collides at the entrance.",
      "Midpoint Property: Useful for linked list merge sort and partitioning."
    ],
    edgeCases: [
      "Single node list with no cycle: Terminates immediately.",
      "Even-length lists: Fast pointer reaches null, returning the second middle node as per convention."
    ]
  },
  {
    id: "monotonic-stack",
    category: "dsa",
    title: "4. Monotonic Stack: Next Greater Element & Daily Temperatures",
    subtitle: "Maintaining sorted stacks for next-greater or previous-smaller queries in linear time",
    complexity: { time: "O(N)", space: "O(N)" },
    tags: ["Monotonic Stack", "Arrays", "Indices", "LeetCode #739"],
    desc: "Maintains elements in strictly monotonic (increasing or decreasing) order. When a new element breaks the invariant, elements are popped and resolved in O(1) amortized time.",
    realWorld: "Stock price span calculations, UI layout view overlap resolutions, weather forecast charts.",
    code: `// Problem: Daily Temperatures (LeetCode #739)
// Find how many days you would have to wait until a warmer temperature
function dailyTemperatures(temperatures) {
  const n = temperatures.length;
  const answer = new Array(n).fill(0);
  const stack = []; // Monotonic decreasing stack storing INDICES

  for (let i = 0; i < n; i++) {
    const currentTemp = temperatures[i];

    // While current temp is warmer than the temp at top of stack,
    // we found the "next greater element" for the index on top!
    while (stack.length > 0 && currentTemp > temperatures[stack[stack.length - 1]]) {
      const prevIndex = stack.pop();
      answer[prevIndex] = i - prevIndex; // Wait days calculation
    }

    stack.push(i);
  }

  return answer;
}

// Problem 2: Next Greater Element in Circular Array (LeetCode #503)
function nextGreaterElements(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);
  const stack = [];

  // Iterate 2 * n times to simulate circular wrap-around
  for (let i = 0; i < 2 * n; i++) {
    const num = nums[i % n];
    while (stack.length > 0 && nums[stack[stack.length - 1]] < num) {
      const idx = stack.pop();
      result[idx] = num;
    }
    if (i < n) stack.push(i);
  }

  return result;
}`,
    walkthrough: [
      "Storing Indices Over Values: Storing indices in the stack allows calculating index deltas (i - prevIndex) and accessing original values in parallel.",
      "Amortized O(N) Efficiency: Even though there is a while loop inside a for loop, each index is pushed onto the stack exactly once and popped at most once.",
      "Circular Array Technique: Looping up to 2 * n with index modulo (i % n) simulates circular lists without duplicating array memory."
    ],
    edgeCases: [
      "Monotonically decreasing input: All elements stay in stack; remaining answers default to 0.",
      "Equal temperature consecutive days: Does not pop if condition is strictly greater (>)."
    ]
  },
  {
    id: "merge-intervals",
    category: "dsa",
    title: "5. Merge Intervals & Interval Scheduling Collisions",
    subtitle: "Sort by timestamp and coalesce overlapping time slices in O(N log N)",
    complexity: { time: "O(N log N)", space: "O(N)" },
    tags: ["Intervals", "Sorting", "Calendars", "LeetCode #56"],
    desc: "Sorts intervals by starting boundaries, then compares the start of the current interval with the end of the previous interval to merge or append.",
    realWorld: "Mobile calendar appointment conflict checks, offline sync batch time windows coalescing.",
    code: `// Problem: Merge Overlapping Intervals (LeetCode #56)
function mergeIntervals(intervals) {
  if (intervals.length <= 1) return intervals;

  // 1. Sort intervals by start time
  intervals.sort((a, b) => a[0] - b[0]);

  const merged = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const lastMerged = merged[merged.length - 1];

    if (current[0] <= lastMerged[1]) {
      // Overlap detected: extend end boundary to maximum
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      // Disjoint interval: push as separate range
      merged.push(current);
    }
  }

  return merged;
}

// Example:
// mergeIntervals([[1,3],[2,6],[8,10],[15,18]])
// Returns: [[1,6],[8,10],[15,18]]`,
    walkthrough: [
      "Sorting Phase: Sorting intervals by starting boundary ensures overlapping intervals are strictly adjacent in the iteration order.",
      "End Boundary Update: When current[0] <= lastMerged[1], update lastMerged[1] = Math.max(lastMerged[1], current[1]) to handle contained intervals like [1, 5] and [2, 3].",
      "Disjoint Separation: If current[0] > lastMerged[1], a gap exists and current becomes the new active interval."
    ],
    edgeCases: [
      "Completely contained intervals: e.g., [1, 10] and [2, 5] correctly merge to [1, 10].",
      "Exact touching boundaries: e.g., [1, 4] and [4, 5] correctly coalesce into [1, 5]."
    ]
  },
  {
    id: "binary-search",
    category: "dsa",
    title: "6. Binary Search Variations: First Bad Version & Rotated Sorted Array",
    subtitle: "Logarithmic search boundaries, integer overflow protection, and rotated partitions",
    complexity: { time: "O(log N)", space: "O(1)" },
    tags: ["Binary Search", "Logarithmic", "Rotated Array", "LeetCode #33", "LeetCode #278"],
    desc: "Precision binary search variants that avoid integer overflow and resolve non-standard monotonic boundaries, including rotated pivots and boundary inflection points.",
    realWorld: "Git bisect automated regression hunting, sorted search auto-complete, build commit debugging.",
    code: `// Problem 1: First Bad Version (LeetCode #278 / Git Bisect)
function solutionFirstBadVersion(isBadVersion) {
  return function (n) {
    let left = 1;
    let right = n;
    let firstBad = n;

    while (left <= right) {
      // Safe midpoint calculation avoiding integer overflow
      const mid = Math.floor(left + (right - left) / 2);

      if (isBadVersion(mid)) {
        firstBad = mid; // Candidate found, look left for earlier
        right = mid - 1;
      } else {
        left = mid + 1; // Good version, look right
      }
    }

    return firstBad;
  };
}

// Problem 2: Search in Rotated Sorted Array (LeetCode #33)
function searchRotated(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (nums[mid] === target) return mid;

    // Check if left half is normally sorted
    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1; // Target lies within sorted left half
      } else {
        left = mid + 1;
      }
    } else {
      // Right half must be normally sorted
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1; // Target lies within sorted right half
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}`,
    walkthrough: [
      "Midpoint Calculation: Math.floor(left + (right - left) / 2) prevents numerical overflow in large arrays.",
      "Rotated Invariant: At least one half of a rotated sorted array is always strictly sorted. We identify which half is sorted, check if target falls inside that range, and prune the other half.",
      "Boundary Convergence: In First Bad Version, right = mid - 1 continuously compresses the boundary toward the earliest failure."
    ],
    edgeCases: [
      "Array with 1 or 2 elements in rotated search: Correctly evaluated without off-by-one errors.",
      "Target not found: Loop exits and returns -1."
    ]
  },
  {
    id: "tree-graph-traversal",
    category: "dsa",
    title: "7. Tree & Graph BFS / DFS for UI Component Hierarchies",
    subtitle: "Level-order traversal and path resolution for DOM trees, backstacks, and nested comments",
    complexity: { time: "O(V + E)", space: "O(V) BFS / O(H) DFS" },
    tags: ["Trees", "BFS", "DFS", "Component Trees", "DOM"],
    desc: "Breadth-First Search and Depth-First Search patterns applied to UI hierarchies. BFS inspects level-order backstack state; DFS resolves deeply nested comment threads and paths.",
    realWorld: "Mobile navigation backstack inspection, nested comment threads (Reddit-style), React Native shadow tree inspection.",
    code: `// 1. Breadth-First Search (Level-Order / Shallowest Match)
function bfsComponentTree(root, predicate) {
  if (!root) return null;
  const queue = [{ node: root, depth: 0, path: [root.name || root.id] }];

  while (queue.length > 0) {
    const { node, depth, path } = queue.shift();

    if (predicate(node)) {
      return { found: node, depth, path };
    }

    if (Array.isArray(node.children)) {
      for (const child of node.children) {
        queue.push({
          node: child,
          depth: depth + 1,
          path: [...path, child.name || child.id]
        });
      }
    }
  }

  return null;
}

// 2. Depth-First Search: Resolve Full Path to Target Node
function findNodePathDFS(root, targetId) {
  if (!root) return null;
  if (root.id === targetId) return [root];

  if (Array.isArray(root.children)) {
    for (const child of root.children) {
      const subPath = findNodePathDFS(child, targetId);
      if (subPath) {
        return [root, ...subPath];
      }
    }
  }

  return null;
}`,
    walkthrough: [
      "BFS Queue Mechanics: Uses FIFO queue to visit all sibling nodes at current depth before descending, finding the shallowest matching node.",
      "DFS Call Stack: Follows each branch to leaf depth, ideal for path construction and deeply nested thread rendering.",
      "Path Accumulation: Propagating ancestor arrays down or up preserves complete breadcrumb lineage."
    ],
    edgeCases: [
      "Component tree with cycles (cross-linked refs): Add a Set of visited IDs to prevent infinite loops.",
      "Leaves with empty children array: Handled safely by Array.isArray check."
    ]
  },
  {
    id: "top-k-elements",
    category: "dsa",
    title: "8. Top K Elements: Bucket Sort & Frequency Counting in O(N)",
    subtitle: "Finding most frequent items without full O(N log N) sorting",
    complexity: { time: "O(N)", space: "O(N)" },
    tags: ["Bucket Sort", "Hash Map", "Top K", "LeetCode #347"],
    desc: "Identifies the K most frequent items in linear O(N) time using a frequency Map combined with Bucket Sort, where bucket index represents occurrence frequency.",
    realWorld: "Top frequent mobile search queries, recently used emoji tray, high-frequency telemetry event counters.",
    code: `// Problem: Top K Frequent Elements (LeetCode #347)
// Time: O(N) using Bucket Sort, Space: O(N)
function topKFrequent(nums, k) {
  // Step 1: Count element frequencies - O(N)
  const freqMap = new Map();
  for (const num of nums) {
    freqMap.set(num, (freqMap.get(num) || 0) + 1);
  }

  // Step 2: Bucket array where index corresponds to frequency
  // Max possible frequency for any element is nums.length
  const buckets = new Array(nums.length + 1).fill(null).map(() => []);
  for (const [num, freq] of freqMap.entries()) {
    buckets[freq].push(num);
  }

  // Step 3: Traverse buckets from highest frequency to lowest
  const result = [];
  for (let f = buckets.length - 1; f >= 0 && result.length < k; f--) {
    if (buckets[f].length > 0) {
      for (const num of buckets[f]) {
        result.push(num);
        if (result.length === k) break;
      }
    }
  }

  return result;
}

// Example:
// topKFrequent([1,1,1,2,2,3], 2) // Returns [1, 2]`,
    walkthrough: [
      "Why Full Sorting is Wasteful: Standard sorting takes O(N log N). When K is small or we want linear speed, Bucket Sort achieves strict O(N).",
      "Frequency as Index: Since no element can appear more than N times, an array of size N + 1 perfectly bounds all possible frequencies.",
      "Descending Accumulation: Scanning from high frequency to low collects the top K items in exact popularity order."
    ],
    edgeCases: [
      "All elements have frequency 1: Gathers first K items immediately.",
      "K equals total distinct elements: Returns all unique keys."
    ]
  },

  // SECTION 3: STRATEGY
  {
    id: "machine-coding-framework",
    category: "strategy",
    title: "The 5-Step Machine Coding Framework",
    subtitle: "The structured mental model to ace live 45-60 minute frontend & mobile coding rounds",
    complexity: { time: "Strategy", space: "Process" },
    tags: ["Interview Strategy", "Communication", "Architecture", "Testing"],
    desc: "A battle-tested 5-step methodology that guarantees you clarify ambiguities, establish clean API boundaries, and test edge cases aloud under interview pressure.",
    realWorld: "Live coding interviews at Stripe, Uber, Meta, and high-growth mobile startups.",
    code: `/* =========================================================================
   THE 5-STEP MACHINE CODING FRAMEWORK
   ========================================================================= */

// STEP 1: Clarify Requirements (5 Minutes)
// - Ask: "Should this support both leading and trailing edges?"
// - Ask: "How should invalid or empty inputs be handled? Throw or return default?"
// - Ask: "Does this need cancellation support for React unmount cleanup?"
// - Ask: "Are inputs guaranteed to be valid types, or should we sanitize?"

// STEP 2: Define Public Interface & Data Structures (5 Minutes)
// - Write out the function signature and method declarations first.
// - Establish internal state variables (timers, queue arrays, maps).
// const limit = pLimit(3);
// limit.activeCount();
// limit.pendingCount();

// STEP 3: Implement the Happy Path (15 Minutes)
// - Write the primary execution flow without getting bogged down in micro-optimizations.
// - Use clear, readable naming (e.g., activeCount, timerId, remaining).
// - Maintain closure encapsulation for internal state.

// STEP 4: Handle Edge Cases & Memory Hygiene (10 Minutes)
// - Memory leak checks: Clear timeouts and intervals in cancel().
// - Clean up empty keys in Map/EventEmitter listeners.
// - Check for zero/negative capacity in LRU caches or concurrency pools.
// - Handle sparse array holes (i in this) in array polyfills.

// STEP 5: Test Aloud & Walk Through (10 Minutes)
// - Don't wait for the interviewer to find bugs!
// - Trace a concrete test case line-by-line using comments:
//   "At t=0, timerId is null, execute immediately."
//   "At t=50, timerId is active, reschedule trailing invocation."
// - Conclude with explicit Big-O Time and Space complexity analysis.`,
    walkthrough: [
      "Step 1 (Clarify): Prevents building the wrong utility. Asking about cancellation in debounce shows Staff-level production awareness.",
      "Step 2 (Interface): Writing types/signatures first acts as a contract and grounds your implementation.",
      "Step 3 (Happy Path): Gets working code on screen fast to reduce interviewer anxiety.",
      "Step 4 (Edge Cases): Proactively demonstrating memory leak prevention sets Senior/Staff candidates apart.",
      "Step 5 (Test Aloud): Running manual execution traces aloud demonstrates rigorous debugging discipline."
    ],
    edgeCases: [
      "Getting stuck on syntax: Talk through the logic in plain English and ask for clarification.",
      "Running out of time: Prioritize a working core over unfinished bonus methods."
    ]
  },
  {
    id: "complexity-cheat-card",
    category: "strategy",
    title: "Runtime Complexity & Memory Reference Card",
    subtitle: "Instant lookup table of time and space complexities across all patterns",
    complexity: { time: "Reference", space: "Cheat Sheet" },
    tags: ["Big-O", "Time Complexity", "Space Complexity", "Quick Reference"],
    desc: "Complete operational breakdown of time and space bounds for every runtime polyfill and algorithmic pattern covered in this handbook.",
    realWorld: "Quick verbal reference right before your technical machine coding interview.",
    code: `/* =========================================================================
   BIG-O TIME & SPACE COMPLEXITY CHEAT SHEET
   =========================================================================
   
   PATTERN / UTILITY              TIME (AVG)    TIME (WORST)   SPACE (WORST)
   -------------------------------------------------------------------------
   Debounce (with Flush/Cancel)   O(1)          O(1)           O(1)
   Throttle (Leading + Trailing)  O(1)          O(1)           O(1)
   Promise.all                    O(N)          O(N)           O(N)
   Promise.allSettled             O(N)          O(N)           O(N)
   Promise.race                   O(1)          O(N)           O(1)
   Promise.any (AggregateError)   O(1)          O(N)           O(N)
   Concurrency Queue (p-limit)    O(N)          O(N)           O(Queue)
   Array.prototype.myMap/Filter   O(N)          O(N)           O(N)
   Array.prototype.myReduce       O(N)          O(N)           O(1) Aux
   Deep Clone (WeakMap)           O(V + E)      O(V + E)       O(V)
   EventEmitter (Pub-Sub)         O(1) On       O(K) Emit      O(Listeners)
   LRU Cache (DLL + Map)          O(1) Get/Put  O(1) Get/Put   O(Capacity)
   Two Pointers (Container Water) O(N)          O(N)           O(1)
   Two Pointers (3Sum)            O(N^2)        O(N^2)         O(1) Aux
   Sliding Window (Longest Sub)   O(N)          O(N)           O(Min(N, Alphabet))
   Sliding Window (Min Window)    O(N + M)      O(N + M)       O(Characters)
   Fast & Slow Pointers (Floyd)   O(N)          O(N)           O(1)
   Monotonic Stack (Daily Temps)  O(N)          O(N)           O(N)
   Merge Intervals (Intervals)    O(N log N)    O(N log N)     O(N)
   Binary Search (First Bad/Rot)  O(log N)      O(log N)       O(1)
   Tree BFS (Level Order)         O(V + E)      O(V + E)       O(V)
   Tree DFS (Path Finding)        O(V + E)      O(V + E)       O(Height)
   Top K Elements (Bucket Sort)   O(N)          O(N)           O(N)
   ========================================================================= */`,
    walkthrough: [
      "Amortized Linear Operations: Monotonic stack is O(N) because each item enters and exits the stack at most once.",
      "Constant Space Primitives: Debounce, Throttle, and Floyd's Cycle Detection operate with strict O(1) auxiliary memory.",
      "Bucket Sort vs Heap: Bucket Sort achieves O(N) time for Top K at the expense of O(N) bucket space, beating O(N log K) heap approaches."
    ],
    edgeCases: [
      "Auxiliary vs Output Space: 3Sum has O(1) auxiliary space, but output array depends on total matching triplets.",
      "Tree Height in DFS: In balanced trees, height is O(log V); in degenerate linked-list trees, height degrades to O(V)."
    ]
  }
];

export default function CodingPatternsPage() {
  const [selectedSection, setSelectedSection] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [expandedCards, setExpandedCards] = useState({});
  const [activeTab, setActiveTab] = useState({}); // { [patternId]: "code" | "walkthrough" }

  const filteredPatterns = useMemo(() => {
    return CODE_PATTERNS.filter((pattern) => {
      const matchesSection =
        selectedSection === "all" || pattern.category === selectedSection;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        pattern.title.toLowerCase().includes(q) ||
        pattern.subtitle.toLowerCase().includes(q) ||
        pattern.desc.toLowerCase().includes(q) ||
        pattern.tags.some((t) => t.toLowerCase().includes(q)) ||
        pattern.code.toLowerCase().includes(q);

      return matchesSection && matchesSearch;
    });
  }, [selectedSection, searchQuery]);

  const handleCopy = (id, codeText) => {
    navigator.clipboard.writeText(codeText);
    setCopiedId(id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2000);
  };

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const toggleAll = (expand) => {
    const next = {};
    CODE_PATTERNS.forEach((p) => {
      next[p.id] = expand;
    });
    setExpandedCards(next);
  };

  const setTab = (id, tab) => {
    setActiveTab((prev) => ({
      ...prev,
      [id]: tab,
    }));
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
          <Badge
            variant="outline"
            className="bg-accent/10 border-accent/30 text-accent font-mono text-xs"
          >
            <FileCode className="w-3 h-3 mr-1 inline" /> Machine Coding &amp; DSA Playbook
          </Badge>
          <span className="text-secondary text-xs font-mono">
            Production Polyfills &amp; Algorithmic Patterns
          </span>
          <Badge variant="outline" className="text-xs font-mono text-emerald-400 border-emerald-500/30">
            20 Exhaustive Implementations
          </Badge>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Machine Coding &amp; <span className="text-accent">Core Algorithms</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed max-w-3xl">
          An exhaustive, production-grade handbook for Senior and Staff engineering machine coding rounds. Covers every JavaScript runtime polyfill, concurrency queue, and algorithmic pattern with line-by-line mechanics, complexity trade-offs, and edge cases.
        </p>

        {/* Quick Filters and Search */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id)}
                className={`text-xs font-mono px-3 py-1.5 rounded-lg border transition-all ${
                  selectedSection === sec.id
                    ? "bg-accent text-background font-bold border-accent shadow-sm"
                    : "bg-surface border-border text-secondary hover:text-primary hover:border-accent/40"
                }`}
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative w-full md:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
              <input
                type="text"
                placeholder="Search polyfill, DSA, code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-border rounded-lg pl-9 pr-3 py-1.5 text-xs text-primary placeholder:text-secondary focus:outline-none focus:border-accent font-mono"
              />
            </div>
            <button
              onClick={() => toggleAll(true)}
              className="text-xs font-mono text-secondary hover:text-primary px-2.5 py-1.5 border border-border rounded-lg bg-surface shrink-0"
              title="Expand all cards"
            >
              Expand All
            </button>
            <button
              onClick={() => toggleAll(false)}
              className="text-xs font-mono text-secondary hover:text-primary px-2.5 py-1.5 border border-border rounded-lg bg-surface shrink-0"
              title="Collapse all cards"
            >
              Collapse
            </button>
          </div>
        </div>
      </header>

      {/* Main Pattern Cards */}
      <main className="max-w-5xl mx-auto px-6 py-10 space-y-8">
        {filteredPatterns.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border rounded-xl">
            <Terminal className="w-8 h-8 text-secondary mx-auto mb-3" />
            <p className="text-secondary text-sm">No coding patterns found matching &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedSection("all");
              }}
              className="mt-3 text-xs text-accent font-mono hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredPatterns.map((pattern) => {
            const isExpanded = expandedCards[pattern.id] !== false; // Default expanded
            const currentTab = activeTab[pattern.id] || "code";

            return (
              <Card
                key={pattern.id}
                id={pattern.id}
                className="bg-surface border-border overflow-hidden transition-all duration-200 hover:border-accent/30"
              >
                {/* Card Header Bar */}
                <div className="p-5 md:p-6 border-b border-border bg-surface/50">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                        {pattern.category === "polyfills"
                          ? "Runtime Polyfill"
                          : pattern.category === "dsa"
                          ? "Algorithm Pattern"
                          : "Interview Strategy"}
                      </span>
                      <Badge variant="outline" className="text-xs font-mono bg-background border-border text-primary">
                        Time: {pattern.complexity.time}
                      </Badge>
                      <Badge variant="outline" className="text-xs font-mono bg-background border-border text-primary">
                        Space: {pattern.complexity.space}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(pattern.id, pattern.code)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-surface text-secondary hover:text-primary transition-colors"
                        title="Copy code implementation"
                      >
                        {copiedId === pattern.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-400 font-semibold">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => toggleExpand(pattern.id)}
                        className="p-1.5 rounded-lg border border-border bg-background text-secondary hover:text-primary hover:bg-surface transition-colors"
                        title={isExpanded ? "Collapse card" : "Expand card"}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <h2
                    onClick={() => toggleExpand(pattern.id)}
                    className="text-lg md:text-xl font-bold text-primary tracking-tight cursor-pointer hover:text-accent transition-colors"
                  >
                    {pattern.title}
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    {pattern.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {pattern.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-background/80 border border-border/80 text-secondary"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collapsible Content */}
                {isExpanded && (
                  <div className="p-5 md:p-6 space-y-5">
                    {/* Pattern Summary & Real World Use Case */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="md:col-span-2 p-3.5 rounded-xl bg-background/50 border border-border">
                        <div className="font-semibold text-primary font-mono mb-1 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5 text-accent" /> Pattern Mechanics:
                        </div>
                        <p className="text-secondary leading-relaxed">
                          {pattern.desc}
                        </p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-accent/5 border border-accent/20">
                        <div className="font-semibold text-accent font-mono mb-1 flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-accent" /> Real-World Application:
                        </div>
                        <p className="text-secondary leading-relaxed">
                          {pattern.realWorld}
                        </p>
                      </div>
                    </div>

                    {/* View Switcher Tabs: Code vs Deep Dive Walkthrough */}
                    <div className="flex items-center justify-between border-b border-border pb-2">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setTab(pattern.id, "code")}
                          className={`text-xs font-mono px-3 py-1.5 rounded-md transition-colors ${
                            currentTab === "code"
                              ? "bg-accent text-background font-bold"
                              : "text-secondary hover:text-primary"
                          }`}
                        >
                          Implementation Code
                        </button>
                        <button
                          onClick={() => setTab(pattern.id, "walkthrough")}
                          className={`text-xs font-mono px-3 py-1.5 rounded-md transition-colors ${
                            currentTab === "walkthrough"
                              ? "bg-accent text-background font-bold"
                              : "text-secondary hover:text-primary"
                          }`}
                        >
                          Mechanics &amp; Edge Cases
                        </button>
                      </div>
                      <span className="text-[11px] font-mono text-secondary hidden sm:inline">
                        Vanilla JS &amp; TS Compatible
                      </span>
                    </div>

                    {/* Tab 1: Code Block */}
                    {currentTab === "code" ? (
                      <div className="relative rounded-xl overflow-hidden border border-border bg-[#0d1117] text-xs font-mono leading-relaxed group">
                        <div className="flex items-center justify-between px-4 py-2 border-b border-border/40 bg-[#161b22] text-[11px] text-secondary">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                            <span className="ml-2 font-mono text-primary/80">{pattern.id}.js</span>
                          </span>
                          <button
                            onClick={() => handleCopy(pattern.id, pattern.code)}
                            className="text-secondary hover:text-accent transition-colors flex items-center gap-1"
                          >
                            {copiedId === pattern.id ? (
                              <Check className="w-3 h-3 text-emerald-400" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedId === pattern.id ? "Copied" : "Copy"}</span>
                          </button>
                        </div>
                        <div className="p-4 overflow-x-auto text-emerald-400 font-mono">
                          <pre>{pattern.code}</pre>
                        </div>
                      </div>
                    ) : (
                      /* Tab 2: Deep Dive Walkthrough & Edge Cases */
                      <div className="space-y-4 pt-1">
                        <div className="p-4 rounded-xl bg-background border border-border space-y-2.5">
                          <h4 className="text-xs font-bold font-mono text-primary flex items-center gap-1.5">
                            <BookmarkCheck className="w-3.5 h-3.5 text-accent" /> Line-by-Line Mechanics:
                          </h4>
                          <ul className="space-y-1.5 text-xs text-secondary list-disc list-inside">
                            {pattern.walkthrough.map((point, pIdx) => (
                              <li key={pIdx} className="leading-relaxed">
                                {point}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {pattern.edgeCases && pattern.edgeCases.length > 0 && (
                          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2">
                            <h4 className="text-xs font-bold font-mono text-amber-400 flex items-center gap-1.5">
                              <Flame className="w-3.5 h-3.5 text-amber-400" /> Crucial Edge Cases &amp; Interview Gotchas:
                            </h4>
                            <ul className="space-y-1.5 text-xs text-secondary list-disc list-inside">
                              {pattern.edgeCases.map((edge, eIdx) => (
                                <li key={eIdx} className="leading-relaxed">
                                  {edge}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            );
          })
        )}
      </main>

      {/* Footer Navigation */}
      <footer className="max-w-5xl mx-auto px-6 pt-12 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
        <Link href="/prep/reading/behavioral-guide">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: Behavioral Guide
          </Button>
        </Link>
        <Link href="/prep/reading/technical-qa">
          <Button variant="primary" size="sm">
            Next: Technical Q&amp;A Playbook &rarr;
          </Button>
        </Link>
      </footer>
    </div>
  );
}
