"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  TrendingUp,
  Landmark,
  Globe,
  Scale,
  BookOpen,
  Atom,
  Cpu,
  Mountain,
  Search,
  CheckCircle2,
  Sparkles,
  X,
} from "lucide-react";
import { SiteNav } from "../../../components/site-nav";
import { Card } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import {
  KNOWLEDGE_CATEGORIES,
  getTotalTopicCount,
} from "../../../lib/knowledge-data";

const ICON_MAP = {
  Brain,
  TrendingUp,
  Landmark,
  Globe,
  Scale,
  BookOpen,
  Atom,
  Cpu,
  Mountain,
};

const COLOR_MAP = {
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-400",
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
  rose: "bg-rose-500/10 border-rose-500/20 text-rose-400",
  indigo: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  violet: "bg-violet-500/10 border-violet-500/20 text-violet-400",
  teal: "bg-teal-500/10 border-teal-500/20 text-teal-400",
};

export default function KnowledgeVaultPage() {
  const [learned, setLearned] = useState({});
  const [query, setQuery] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("amit_knowledge_learned");
      if (saved) setLearned(JSON.parse(saved));
    } catch (e) {}
  }, []);

  const totalTopics = getTotalTopicCount();
  const learnedCount = Object.values(learned).filter(Boolean).length;
  const progressPct = totalTopics > 0 ? Math.round((learnedCount / totalTopics) * 100) : 0;

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const matches = [];
    for (const cat of KNOWLEDGE_CATEGORIES) {
      for (const topic of cat.topics) {
        if (
          topic.title.toLowerCase().includes(q) ||
          topic.hook.toLowerCase().includes(q) ||
          topic.coreIdea.toLowerCase().includes(q)
        ) {
          matches.push({ ...topic, categorySlug: cat.slug, categoryTitle: cat.title });
        }
      }
    }
    return matches.slice(0, 20);
  }, [query]);

  return (
    <div className="min-h-screen bg-background text-primary">
      <SiteNav />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/prep"
            className="inline-flex items-center gap-2 text-xs font-mono text-secondary hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to /prep
          </Link>
          <Badge variant="outline" className="text-xs font-mono border-accent/30 text-accent">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            {totalTopics} Verified Topics • 9 Disciplines
          </Badge>
        </div>

        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            The Knowledge Vault
          </h1>
          <p className="text-secondary max-w-2xl leading-relaxed">
            Bite-sized, zero-fluff deep dives into 9 core disciplines—built to make you sharper every day with real-world examples, mental models, and verified facts.
          </p>
        </div>

        {/* Overall Progress */}
        <Card className="p-5 mb-8 bg-surface/70 border-border">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Overall Mastery</span>
            </div>
            <span className="text-xs font-mono text-secondary">
              {learnedCount} / {totalTopics} topics ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-background overflow-hidden border border-border/50">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </Card>

        {/* Global Search */}
        <div className="relative mb-10">
          <Search className="w-4 h-4 text-secondary absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any topic across all 9 disciplines (e.g., Neuroplasticity, Thucydides, CRISPR, Game Theory)..."
            className="w-full pl-11 pr-10 py-3.5 rounded-xl bg-surface border border-border text-sm text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary p-1"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {query.trim() ? (
          <div className="space-y-3">
            <p className="text-xs font-mono text-secondary mb-4">
              Found {searchResults.length} matching topic{searchResults.length === 1 ? "" : "s"}
            </p>
            {searchResults.length === 0 ? (
              <Card className="p-8 text-center text-secondary text-sm">
                No topics matched &ldquo;{query}&rdquo;. Try another keyword.
              </Card>
            ) : (
              searchResults.map((item) => (
                <Link
                  key={`${item.categorySlug}-${item.id}`}
                  href={`/prep/knowledge/${item.categorySlug}#${item.id}`}
                  className="block p-5 rounded-xl bg-surface border border-border hover:border-accent/50 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-mono text-accent">{item.categoryTitle}</span>
                    {learned[`${item.categorySlug}:${item.id}`] && (
                      <span className="text-[11px] font-mono text-emerald-400 inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Learned
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-primary mb-1">{item.title}</h3>
                  <p className="text-xs text-secondary">{item.hook}</p>
                </Link>
              ))
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {KNOWLEDGE_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || BookOpen;
              const colorCls = COLOR_MAP[cat.color] || COLOR_MAP.blue;
              const catLearned = cat.topics.filter(
                (t) => learned[`${cat.slug}:${t.id}`]
              ).length;

              return (
                <Link
                  key={cat.slug}
                  href={`/prep/knowledge/${cat.slug}`}
                  className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-transform ${colorCls}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono text-secondary">
                        {catLearned}/{cat.topics.length} done
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                      {cat.title}
                    </h2>
                    <p className="text-xs text-secondary leading-relaxed mb-5">
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
                    <span>Explore {cat.topics.length} Topics</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
