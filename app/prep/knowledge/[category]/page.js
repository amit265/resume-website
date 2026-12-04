"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  Sparkles,
  Compass,
  Zap,
  Search,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import {
  KNOWLEDGE_CATEGORIES,
  getCategoryBySlug,
} from "../../../../lib/knowledge-data";

export default function KnowledgeCategoryPage() {
  const params = useParams();
  const slug = params?.category;
  const category = getCategoryBySlug(slug);

  const [learned, setLearned] = useState({});
  const [expanded, setExpanded] = useState({});
  const [filter, setFilter] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("amit_knowledge_learned");
      if (saved) setLearned(JSON.parse(saved));
    } catch (e) {}

    if (typeof window !== "undefined" && window.location.hash) {
      const targetId = window.location.hash.slice(1);
      if (targetId) {
        setExpanded((prev) => ({ ...prev, [targetId]: true }));
      }
    }
  }, []);

  const toggleLearned = (e, topicId) => {
    e.stopPropagation();
    const key = `${slug}:${topicId}`;
    setLearned((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("amit_knowledge_learned", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const toggleExpand = (topicId) => {
    setExpanded((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const filteredTopics = useMemo(() => {
    if (!category) return [];
    const q = filter.trim().toLowerCase();
    if (!q) return category.topics;
    return category.topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.hook.toLowerCase().includes(q) ||
        t.coreIdea.toLowerCase().includes(q)
    );
  }, [category, filter]);

  const allExpanded =
    filteredTopics.length > 0 &&
    filteredTopics.every((t) => expanded[t.id]);

  const toggleExpandAll = () => {
    const nextState = !allExpanded;
    const next = { ...expanded };
    for (const t of filteredTopics) {
      next[t.id] = nextState;
    }
    setExpanded(next);
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-background text-primary">
        <SiteNav />
        <main className="max-w-4xl mx-auto px-4 pt-28 text-center">
          <h1 className="text-2xl font-bold mb-4">Category not found</h1>
          <Link href="/prep/knowledge" className="text-accent underline text-sm">
            Return to Knowledge Vault
          </Link>
        </main>
      </div>
    );
  }

  const currentIdx = KNOWLEDGE_CATEGORIES.findIndex((c) => c.slug === slug);
  const prevCat = currentIdx > 0 ? KNOWLEDGE_CATEGORIES[currentIdx - 1] : null;
  const nextCat =
    currentIdx < KNOWLEDGE_CATEGORIES.length - 1
      ? KNOWLEDGE_CATEGORIES[currentIdx + 1]
      : null;

  const learnedCount = category.topics.filter(
    (t) => learned[`${slug}:${t.id}`]
  ).length;
  const pct = Math.round((learnedCount / category.topics.length) * 100);

  return (
    <div className="min-h-screen bg-background text-primary">
      <SiteNav />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            href="/prep/knowledge"
            className="inline-flex items-center gap-2 text-xs font-mono text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            All Disciplines
          </Link>
          <Badge variant="outline" className="text-xs font-mono border-accent/30 text-accent">
            {learnedCount} / {category.topics.length} Learned ({pct}%)
          </Badge>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            {category.title}
          </h1>
          <p className="text-secondary leading-relaxed">{category.subtitle}</p>
        </div>

        {/* Filter bar + Expand/Collapse All */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-secondary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder={`Filter ${category.topics.length} topics in ${category.title}...`}
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface border border-border text-sm text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent"
            />
          </div>
          <button
            onClick={toggleExpandAll}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-border text-xs font-mono text-secondary hover:text-primary hover:border-accent/40 transition-colors shrink-0"
          >
            <ChevronsUpDown className="w-4 h-4 text-accent" />
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>

        {/* Collapsible Topics list */}
        <div className="space-y-3">
          {filteredTopics.map((topic, idx) => {
            const isDone = !!learned[`${slug}:${topic.id}`];
            const isOpen = !!expanded[topic.id];
            return (
              <Card
                key={topic.id}
                id={topic.id}
                className={`transition-all border overflow-hidden ${
                  isDone
                    ? "bg-surface/40 border-emerald-500/30"
                    : "bg-surface border-border hover:border-accent/30"
                }`}
              >
                {/* Clickable Header */}
                <div
                  onClick={() => toggleExpand(topic.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleExpand(topic.id);
                    }
                  }}
                  className="p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 mb-0.5">
                      <span className="text-[11px] font-mono text-secondary/70 shrink-0">
                        #{String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-primary truncate">
                        {topic.title}
                      </h2>
                    </div>
                    {!isOpen && (
                      <p className="text-xs text-secondary/80 truncate pl-7">
                        {topic.hook}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => toggleLearned(e, topic.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                        isDone
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "bg-background border-border text-secondary hover:text-primary hover:border-accent/40"
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Learned</span>
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Mark</span>
                        </>
                      )}
                    </button>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-secondary" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-secondary" />
                    )}
                  </div>
                </div>

                {/* Expanded Essay Content */}
                {isOpen && (
                  <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-border/50">
                    <p className="text-sm font-medium text-accent italic mb-4">
                      &ldquo;{topic.hook}&rdquo;
                    </p>

                    <div className="mb-4 space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-secondary mb-1">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                        Deep Dive
                      </div>
                      {topic.coreIdea.split("\n\n").map((para, pIdx) => (
                        <p key={pIdx} className="text-sm text-primary/90 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>

                    <div className="mb-4 p-3.5 rounded-xl bg-background/60 border border-border/60">
                      <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-400 mb-1">
                        <Compass className="w-3.5 h-3.5" />
                        Real-World Example
                      </div>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                        {topic.realWorldExample}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                        <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-1">
                          <Zap className="w-3.5 h-3.5" />
                          Key Takeaway
                        </div>
                        <p className="text-xs text-secondary leading-relaxed">
                          {topic.keyTakeaway}
                        </p>
                      </div>
                      {topic.funFact && (
                        <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/20">
                          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-purple-400 mb-1">
                            <Sparkles className="w-3.5 h-3.5" />
                            Verified Fact
                          </div>
                          <p className="text-xs text-secondary leading-relaxed">
                            {topic.funFact}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>

        {/* Prev / Next Category Navigation */}
        <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          {prevCat ? (
            <Link
              href={`/prep/knowledge/${prevCat.slug}`}
              className="inline-flex items-center gap-2 text-xs font-mono text-secondary hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {prevCat.title}
            </Link>
          ) : (
            <div />
          )}
          {nextCat && (
            <Link
              href={`/prep/knowledge/${nextCat.slug}`}
              className="inline-flex items-center gap-2 text-xs font-mono text-accent hover:underline"
            >
              Next: {nextCat.title}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
