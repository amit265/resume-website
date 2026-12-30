"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  Compass,
  ExternalLink,
  Lightbulb,
  ListFilter,
  Search,
  Sparkles,
  AlertTriangle,
  MessageSquareQuote,
  Workflow,
  X,
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import {
  AI_ENGINEERING_PHASES,
  AI_ENGINEERING_SOURCE,
  AI_ENGINEERING_TOPICS,
} from "../../../../lib/ai-engineering-data";

const DIFFICULTY_STYLES = {
  Beginner: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
  Intermediate: "bg-amber-500/10 border-amber-500/30 text-amber-400",
  Advanced: "bg-rose-500/10 border-rose-500/30 text-rose-400",
};

const STORAGE_KEY = "amit_ai_eng_learned";

export default function AIEngineeringPlaybookPage() {
  const [learned, setLearned] = useState({});
  const [activePhase, setActivePhase] = useState("all");
  const [sortMode, setSortMode] = useState("learning"); // "learning" | "thread"
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLearned(JSON.parse(saved));
    } catch (e) {}
  }, []);

  const toggleLearned = (id) => {
    setLearned((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const orderedTopics = useMemo(() => {
    const base = [...AI_ENGINEERING_TOPICS];
    if (sortMode === "thread") {
      base.sort((a, b) => a.threadOrder - b.threadOrder);
    }
    return base;
  }, [sortMode]);

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orderedTopics.filter((topic) => {
      if (activePhase !== "all" && topic.phaseKey !== activePhase) return false;
      if (!q) return true;
      const haystack = [
        topic.title,
        topic.tagline,
        topic.analogy,
        topic.simpleSummary,
        topic.phase,
        topic.articleTitle,
        ...topic.keyConcepts.map((c) => `${c.term} ${c.meaning}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [orderedTopics, activePhase, query]);

  const totalCount = AI_ENGINEERING_TOPICS.length;
  const learnedCount = AI_ENGINEERING_TOPICS.filter((t) => learned[t.id]).length;
  const progressPct = Math.round((learnedCount / totalCount) * 100);

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-32">
      <SiteNav activePath="/prep" />

      {/* Header */}
      <header className="pt-32 pb-10 px-6 max-w-6xl mx-auto border-b border-border">
        <Link
          href="/prep"
          className="inline-flex items-center text-xs font-mono text-secondary hover:text-accent mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Mission Control Dashboard
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono text-xs">
            <Sparkles className="w-3 h-3 mr-1 inline" /> AI Engineering Curriculum
          </Badge>
          <span className="text-secondary text-xs font-mono flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent" /> 15 Deep Dives • Plain English + Examples
          </span>
          <a
            href={AI_ENGINEERING_SOURCE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-accent text-xs font-mono border-l border-border pl-3 inline-flex items-center gap-1 transition-colors"
          >
            Source: {AI_ENGINEERING_SOURCE.author}
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-primary">
          AI Engineering Playbook:{" "}
          <span className="text-accent">15 Concepts Explained Simply</span>
        </h1>
        <p className="text-secondary text-base md:text-lg leading-relaxed max-w-4xl">
          Every essential AI engineering topic from Neo Kim&apos;s roadmap — broken down with everyday
          analogies, clear flow diagrams, step-by-step explanations, real code examples, common
          mistakes, and crisp interview takeaways. No unnecessary jargon.
        </p>

        {/* Progress Bar */}
        <div className="mt-8 p-5 rounded-2xl bg-surface border border-border max-w-2xl">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-secondary">
              Study Progress:{" "}
              <strong className="text-primary">
                {learnedCount} / {totalCount}
              </strong>{" "}
              topics understood
            </span>
            <span className="text-accent font-bold">{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 bg-background rounded-full overflow-hidden border border-border">
            <div
              className="h-full bg-accent transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Controls: Search, Phase Filter, Sort */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search RAG, MCP, LoRA, HNSW, caching..."
                className="w-full pl-9 pr-9 py-2 rounded-xl bg-surface border border-border text-sm text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-xl border border-border bg-surface p-1 text-xs font-mono self-start">
              <button
                type="button"
                onClick={() => setSortMode("learning")}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  sortMode === "learning"
                    ? "bg-accent text-white font-bold"
                    : "text-secondary hover:text-primary"
                }`}
              >
                Learning Order
              </button>
              <button
                type="button"
                onClick={() => setSortMode("thread")}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  sortMode === "thread"
                    ? "bg-accent text-white font-bold"
                    : "text-secondary hover:text-primary"
                }`}
              >
                Thread #1–#15
              </button>
            </div>
          </div>

          {/* Phase Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <ListFilter className="w-3.5 h-3.5 text-accent shrink-0" />
            {AI_ENGINEERING_PHASES.map((phase) => (
              <button
                key={phase.key}
                type="button"
                onClick={() => setActivePhase(phase.key)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                  activePhase === phase.key
                    ? "bg-accent/15 border-accent text-accent font-bold"
                    : "bg-surface border-border text-secondary hover:text-primary hover:border-accent/40"
                }`}
              >
                {phase.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Sticky Desktop Sidebar TOC */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24 space-y-5">
            <div className="p-5 rounded-2xl bg-surface border border-border shadow-surface max-h-[calc(100vh-8rem)] overflow-y-auto">
              <div className="text-xs font-mono uppercase tracking-wider text-accent font-bold mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Curriculum ({filteredTopics.length})
              </div>
              <nav className="space-y-1">
                {filteredTopics.map((topic) => {
                  const isDone = Boolean(learned[topic.id]);
                  return (
                    <a
                      key={topic.id}
                      href={`#${topic.id}`}
                      className="flex items-start gap-2 text-xs font-medium py-1.5 px-2 rounded-lg text-secondary hover:text-accent hover:bg-surface-hover transition-colors leading-snug"
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <span className="text-accent font-mono shrink-0 w-5">
                          #{topic.threadOrder}
                        </span>
                      )}
                      <span className={isDone ? "line-through opacity-75" : ""}>
                        {topic.title}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-xs text-secondary leading-relaxed">
              <span className="font-semibold text-primary block mb-1">How to Study This:</span>
              Start in <strong className="text-primary">Learning Order</strong> so Foundations come
              before RAG, MCP, Agents, and Scaling. Explain each analogy aloud before checking it off.
            </div>
          </aside>

          {/* Topic Sections */}
          <article className="flex-1 min-w-0 space-y-14">
            {filteredTopics.length === 0 ? (
              <Card className="p-10 text-center bg-surface border-border">
                <p className="text-secondary text-sm">
                  No topics matched <strong className="text-primary">&quot;{query}&quot;</strong>.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setQuery("");
                    setActivePhase("all");
                  }}
                >
                  Reset Filters
                </Button>
              </Card>
            ) : (
              filteredTopics.map((topic) => {
                const isDone = Boolean(learned[topic.id]);
                return (
                  <section
                    key={topic.id}
                    id={topic.id}
                    className={`scroll-mt-24 rounded-2xl border p-6 sm:p-8 space-y-6 transition-colors ${
                      isDone
                        ? "bg-surface/60 border-emerald-500/30"
                        : "bg-surface/40 border-border"
                    }`}
                  >
                    {/* Section Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border pb-5">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant="outline"
                            className="border-accent/40 text-accent font-mono text-[11px]"
                          >
                            Thread #{topic.threadOrder}
                          </Badge>
                          <Badge
                            variant="outline"
                            className={`font-mono text-[11px] ${
                              DIFFICULTY_STYLES[topic.difficulty] || ""
                            }`}
                          >
                            {topic.difficulty}
                          </Badge>
                          <span className="text-[11px] font-mono text-secondary">
                            {topic.phase}
                          </span>
                          <span className="text-[11px] font-mono text-secondary">
                            • {topic.readTime}
                          </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                          {topic.title}
                        </h2>
                        <p className="text-sm text-secondary leading-relaxed">
                          {topic.tagline}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleLearned(topic.id)}
                        className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-mono transition-all ${
                          isDone
                            ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400 font-bold"
                            : "bg-background border-border text-secondary hover:border-accent hover:text-accent"
                        }`}
                      >
                        {isDone ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Understood
                          </>
                        ) : (
                          <>
                            <Circle className="w-4 h-4" /> Mark Done
                          </>
                        )}
                      </button>
                    </div>

                    {/* Easy Analogy */}
                    <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/25 space-y-2">
                      <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
                        <Lightbulb className="w-4 h-4" /> Easy Way to Think About It (Analogy)
                      </div>
                      <p className="text-sm text-primary/95 leading-relaxed">{topic.analogy}</p>
                    </div>

                    {/* Plain-English Summary */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase tracking-wider">
                        <Compass className="w-4 h-4" /> In Plain English
                      </div>
                      <p className="text-sm sm:text-base text-secondary leading-relaxed">
                        {topic.simpleSummary}
                      </p>
                    </div>

                    {/* Flow Diagram */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-primary font-mono text-xs font-bold uppercase tracking-wider">
                        <Workflow className="w-4 h-4 text-accent" /> How It Connects (Mental Map)
                      </div>
                      <pre className="p-4 sm:p-5 rounded-xl bg-background border border-border text-xs sm:text-[13px] font-mono text-primary/90 overflow-x-auto leading-relaxed">
                        {topic.diagram}
                      </pre>
                    </div>

                    {/* Step-by-Step */}
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-primary">
                        Step-by-Step Breakdown
                      </h3>
                      <div className="space-y-3">
                        {topic.howItWorks.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-background/70 border border-border/80 space-y-1"
                          >
                            <div className="text-sm font-bold text-primary">{item.step}</div>
                            <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Concrete Example */}
                    <div className="rounded-xl border border-accent/30 bg-accent/5 p-5 space-y-3">
                      <div className="flex items-center gap-2 text-accent font-mono text-xs font-bold uppercase tracking-wider">
                        <Code2 className="w-4 h-4" /> Real-World Example: {topic.example.title}
                      </div>
                      <p className="text-xs sm:text-sm text-primary/90 leading-relaxed">
                        <strong>Scenario:</strong> {topic.example.scenario}
                      </p>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                        {topic.example.walkthrough}
                      </p>
                      {topic.example.code && (
                        <pre className="p-4 rounded-xl bg-background border border-border text-xs font-mono text-primary/90 overflow-x-auto leading-relaxed">
                          <code>{topic.example.code}</code>
                        </pre>
                      )}
                    </div>

                    {/* Key Concepts */}
                    <div className="space-y-3">
                      <h3 className="text-sm font-mono uppercase tracking-wider text-primary font-bold">
                        Key Terms Cheat Sheet
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {topic.keyConcepts.map((kc, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-xl bg-background/60 border border-border/80 text-xs leading-relaxed"
                          >
                            <span className="font-bold text-accent font-mono block mb-1">
                              {kc.term}
                            </span>
                            <span className="text-secondary">{kc.meaning}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Common Mistakes + Interview Takeaway */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                      <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 space-y-2">
                        <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
                          <AlertTriangle className="w-4 h-4" /> Common Mistakes
                        </div>
                        <ul className="space-y-1.5 text-xs text-secondary leading-relaxed list-disc pl-4">
                          {topic.commonMistakes.map((m, idx) => (
                            <li key={idx}>{m}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
                        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
                          <MessageSquareQuote className="w-4 h-4" /> Interview Takeaway
                        </div>
                        <p className="text-xs sm:text-sm text-primary/90 leading-relaxed">
                          {topic.interviewTakeaway}
                        </p>
                      </div>
                    </div>
                  </section>
                );
              })
            )}
          </article>
        </div>
      </div>

      {/* Footer Links */}
      <footer className="max-w-6xl mx-auto px-6 pt-12 border-t border-border flex flex-wrap gap-4 justify-between items-center">
        <Link href="/prep">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to /prep Dashboard
          </Button>
        </Link>
        <Link href="/prep/reading/ai">
          <Button variant="primary" size="sm">
            Companion: The AI Odyssey Handbook <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
