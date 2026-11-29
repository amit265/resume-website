import Link from "next/link";
import { ArrowLeft, Code, Copy, Check, Terminal, FileCode, CheckCircle2 } from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const metadata = {
  title: "JavaScript & Mobile Coding Patterns Cheatsheet | Amit Kumar",
  robots: { index: false, follow: false },
};

const CODE_PATTERNS = [
  {
    title: "1. Rate Limiting: Debounce & Throttle (From Scratch)",
    desc: "The #1 most frequently asked machine coding utility in frontend and mobile interviews.",
    code: `// Debounce: Executes only after 'delay' ms of silence
function debounce(fn, delay) {
  let timerId = null;
  return function (...args) {
    if (timerId) clearTimeout(timerId);
    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Throttle: Executes at most once every 'limit' ms
function throttle(fn, limit) {
  let inThrottle = false;
  return function (...args) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}`
  },
  {
    title: "2. Async Concurrency: Custom Promise.all & p-limit Queue",
    desc: "Handling parallel asynchronous tasks and rate-limiting concurrent network requests.",
    code: `// Custom Promise.all implementation
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = [];
    let completed = 0;

    if (promises.length === 0) return resolve(results);

    promises.forEach((p, index) => {
      Promise.resolve(p)
        .then((val) => {
          results[index] = val;
          completed++;
          if (completed === promises.length) {
            resolve(results);
          }
        })
        .catch(reject); // Fail-fast on first error
    });
  });
}

// Concurrency Queue: limit concurrent executions (e.g., max 3 active API calls)
function pLimit(concurrency) {
  const queue = [];
  let activeCount = 0;

  const next = () => {
    activeCount--;
    if (queue.length > 0) {
      queue.shift()();
    }
  };

  return function run(fn) {
    return new Promise((resolve, reject) => {
      const execute = () => {
        activeCount++;
        fn()
          .then(resolve)
          .catch(reject)
          .finally(next);
      };

      if (activeCount < concurrency) {
        execute();
      } else {
        queue.push(execute);
      }
    });
  };
}`
  },
  {
    title: "3. Array Utilities: Custom Map, Filter & Reduce Polyfills",
    desc: "Demonstrates core prototype delegation and this-context binding.",
    code: `// Array.prototype.myMap
Array.prototype.myMap = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result.push(callback(this[i], i, this));
    }
  }
  return result;
};

// Array.prototype.myFilter
Array.prototype.myFilter = function (callback) {
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};

// Array.prototype.myReduce
Array.prototype.myReduce = function (callback, initialValue) {
  let accumulator = initialValue !== undefined ? initialValue : this[0];
  let startIndex = initialValue !== undefined ? 0 : 1;

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = callback(accumulator, this[i], i, this);
    }
  }
  return accumulator;
};`
  },
  {
    title: "4. Two Pointers Pattern: Two Sum & Container With Most Water",
    desc: "Optimal O(N) linear time and O(1) space algorithms.",
    code: `// 1. Two Sum (Sorted array) - Two Pointers O(N) time, O(1) space
function twoSumSorted(numbers, target) {
  let left = 0, right = numbers.length - 1;
  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) return [left + 1, right + 1];
    if (sum < target) left++;
    else right--;
  }
  return [];
}

// 2. Container With Most Water (LeetCode #11)
function maxArea(height) {
  let max = 0, left = 0, right = height.length - 1;
  while (left < right) {
    const w = right - left;
    const h = Math.min(height[left], height[right]);
    max = Math.max(max, w * h);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return max;
}`
  },
  {
    title: "5. Sliding Window Pattern: Longest Substring Without Repeating",
    desc: "Dynamically resizing sub-arrays with HashSets in O(N) time.",
    code: `// Longest Substring Without Repeating Characters (LeetCode #3)
function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let maxLen = 0, left = 0;

  for (let right = 0; right < s.length; right++) {
    while (seen.has(s[right])) {
      seen.delete(s[left]);
      left++;
    }
    seen.add(s[right]);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}`
  },
  {
    title: "6. Fast & Slow Pointers: Linked List Cycle Detection",
    desc: "Floyd's Tortoise and Hare algorithm.",
    code: `// Detect Cycle in Linked List (LeetCode #141)
function hasCycle(head) {
  let slow = head, fast = head;

  while (fast !== null && fast.next !== null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      return true; // Cycle detected
    }
  }

  return false;
}`
  },
  {
    title: "7. Monotonic Stack: Daily Temperatures & Valid Parentheses",
    desc: "Maintaining sorted stacks for next-greater-element queries in O(N).",
    code: `// Daily Temperatures (LeetCode #739)
function dailyTemperatures(temperatures) {
  const result = new Array(temperatures.length).fill(0);
  const stack = []; // stores indices

  for (let i = 0; i < temperatures.length; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prevIndex = stack.pop();
      result[prevIndex] = i - prevIndex;
    }
    stack.push(i);
  }

  return result;
}

// Valid Parentheses (LeetCode #20)
function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };

  for (const char of s) {
    if (char in map) {
      if (stack.pop() !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
}`
  }
];

export default function CodingPatternsPage() {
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
            <FileCode className="w-3 h-3 mr-1 inline" /> Code Cheatsheet
          </Badge>
          <span className="text-secondary text-xs font-mono">Clean Vanilla JS &amp; TS Patterns</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          JavaScript &amp; Mobile <span className="text-accent">Coding Patterns</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed">
          Clean, production-grade implementations of the most common polyfills, rate limiters, concurrency queues, and algorithmic patterns asked in live machine coding rounds.
        </p>
      </header>

      {/* Code Blocks List */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {CODE_PATTERNS.map((pattern, idx) => (
          <Card key={idx} className="p-6 md:p-8 bg-surface border-border overflow-hidden space-y-4">
            <div>
              <h2 className="text-xl font-bold text-primary mb-1">
                {pattern.title}
              </h2>
              <p className="text-xs text-secondary leading-relaxed">
                {pattern.desc}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-border bg-[#0d1117] p-4 text-xs font-mono text-emerald-400 overflow-x-auto leading-relaxed">
              <pre>{pattern.code}</pre>
            </div>
          </Card>
        ))}
      </main>

      {/* Footer Navigation */}
      <footer className="max-w-4xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
        <Link href="/prep/reading/behavioral-guide">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: Behavioral Guide
          </Button>
        </Link>
        <Link href="/prep">
          <Button variant="primary" size="sm">
            Return to Mission Control Dashboard
          </Button>
        </Link>
      </footer>
    </div>
  );
}
