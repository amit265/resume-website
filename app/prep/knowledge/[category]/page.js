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
  const [filter, setFilter] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("amit_knowledge_learned");
      if (saved) setLearned(JSON.parse(saved));
    } catch (e) {}
  }, []);

  const toggleLearned = (topicId) => {
    const key = `${slug}:${topicId}`;
    setLearned((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem("amit_knowledge_learned", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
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

        {/* Filter bar */}
        <div className="relative mb-8">
          <Search className="w-4 h-4 text-secondary absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={`Filter ${category.topics.length} topics in ${category.title}...`}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface border border-border text-sm text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent"
          />
        </div>

        {/* Topics list */}
        <div className="space-y-6">
          {filteredTopics.map((topic, idx) => {
            const isDone = !!learned[`${slug}:${topic.id}`];
            return (
              <Card
                key={topic.id}
                id={topic.id}
                className={`p-6 transition-all border ${
                  isDone
                    ? "bg-surface/40 border-emerald-500/30"
                    : "bg-surface border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <span className="text-[11px] font-mono text-secondary/70">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl font-bold text-primary">{topic.title}</h2>
                  </div>
                  <button
                    onClick={() => toggleLearned(topic.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors shrink-0 ${
                      isDone
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : "bg-background border-border text-secondary hover:text-primary hover:border-accent/40"
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Learned
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" /> Mark Learned
                      </>
                    )}
                  </button>
                </div>

                {/* Hook */}
                <p className="text-sm font-medium text-accent italic mb-4">
                  &ldquo;{topic.hook}&rdquo;
                </p>

                {/* Core Idea / Essay */}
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

                {/* Real World Example */}
                <div className="mb-4 p-3.5 rounded-xl bg-background/60 border border-border/60">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-blue-400 mb-1">
                    <Compass className="w-3.5 h-3.5" />
                    Real-World Example
                  </div>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {topic.realWorldExample}
                  </p>
                </div>

                {/* Takeaway & Fun Fact */}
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
