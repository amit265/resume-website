"use client";

import { useState, useEffect } from "react";
import {
  Mic,
  Video,
  CheckCircle2,
  Circle,
  Clock,
  Sparkles,
  Copy,
  Check,
  Volume2,
  Camera,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
  Layers,
  Wrench,
  FileText,
  RotateCcw,
} from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  CONTENT_MODULES,
  EXPOSURE_LADDER,
  PRE_RECORD_RITUAL,
  HOOK_FORMULAS,
  SCRIPT_TEMPLATE_REEL,
  GEAR_AND_TOOLS,
} from "../lib/content-course-data";

const STORAGE_KEYS = {
  tasks: "amit_content_course_tasks",
  notes: "amit_content_course_notes",
  activeModule: "amit_content_course_active_module",
};

export function ContentCreatorCourse() {
  const [activeModuleId, setActiveModuleId] = useState(1);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [moduleNotes, setModuleNotes] = useState({});
  const [copiedKey, setCopiedKey] = useState("");
  const [openLessons, setOpenLessons] = useState({ 0: true });
  const [showToolbox, setShowToolbox] = useState("hooks");

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEYS.tasks);
      if (savedTasks) setCheckedTasks(JSON.parse(savedTasks));

      const savedNotes = localStorage.getItem(STORAGE_KEYS.notes);
      if (savedNotes) setModuleNotes(JSON.parse(savedNotes));

      const savedModule = localStorage.getItem(STORAGE_KEYS.activeModule);
      if (savedModule) setActiveModuleId(Number(savedModule));
    } catch (e) {
      console.error("Failed to load content creator course state", e);
    }
  }, []);

  const toggleTask = (taskId) => {
    setCheckedTasks((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      try {
        localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const selectModule = (moduleId) => {
    setActiveModuleId(moduleId);
    setOpenLessons({ 0: true });
    try {
      localStorage.setItem(STORAGE_KEYS.activeModule, String(moduleId));
    } catch (e) {}
  };

  const handleNoteChange = (text) => {
    setModuleNotes((prev) => {
      const next = { ...prev, [activeModuleId]: text };
      try {
        localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const copyText = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(""), 2000);
  };

  const toggleLesson = (idx) => {
    setOpenLessons((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetProgress = () => {
    if (!window.confirm("Reset all checked practice tasks for this course?")) return;
    setCheckedTasks({});
    try {
      localStorage.removeItem(STORAGE_KEYS.tasks);
    } catch (e) {}
  };

  const totalTasks = CONTENT_MODULES.reduce((sum, m) => sum + m.tasks.length, 0);
  const completedTasks = Object.values(checkedTasks).filter(Boolean).length;
  const overallPercent = Math.round((completedTasks / totalTasks) * 100);

  const activeModule =
    CONTENT_MODULES.find((m) => m.id === activeModuleId) || CONTENT_MODULES[0];
  const activeModuleDone = activeModule.tasks.filter((t) => checkedTasks[t.id]).length;
  const activeModuleTotal = activeModule.tasks.length;
  const activeModulePercent = Math.round((activeModuleDone / activeModuleTotal) * 100);

  return (
    <section
      id="voice-camera-course"
      className="max-w-7xl mx-auto px-6 mt-20 pt-12 border-t border-border"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge
              variant="outline"
              className="bg-violet-500/10 border-violet-500/30 text-violet-400 font-mono text-[11px]"
            >
              <Mic className="w-3.5 h-3.5 mr-1 inline" />
              Self-Paced 6-Module Course
            </Badge>
            <Badge
              variant="outline"
              className="border-emerald-500/30 text-emerald-400 font-mono text-[11px]"
            >
              Introvert-Friendly • English Only
            </Badge>
            <Badge
              variant="outline"
              className="border-border text-secondary font-mono text-[11px]"
            >
              Reels &amp; YouTube Shorts (9:16)
            </Badge>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary flex items-center gap-3">
            <Video className="w-7 h-7 text-accent shrink-0" />
            Quiet Creator Lab: Voice to On-Camera Mastery
          </h2>
          <p className="text-secondary text-sm mt-2 max-w-3xl leading-relaxed">
            A low-pressure, gradual exposure course built specifically for shy and introverted creators. Start completely faceless in private, build studio-clean English audio, and step calmly on camera—one micro-habit at a time.
          </p>
        </div>

        {/* Overall Progress Pill */}
        <Card className="p-4 bg-surface border-border min-w-[260px]">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-mono text-secondary uppercase tracking-wider">
              Course Progress
            </span>
            <span className="font-bold text-accent font-mono">
              {completedTasks}/{totalTasks} tasks ({overallPercent}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-background border border-border overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-500"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
          {completedTasks > 0 && (
            <button
              type="button"
              onClick={resetProgress}
              className="mt-2.5 inline-flex items-center gap-1 text-[11px] text-secondary hover:text-primary transition-colors"
            >
              <RotateCcw className="w-3 h-3" /> Reset checkboxes
            </button>
          )}
        </Card>
      </div>

      {/* Gradual Exposure Ladder */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary mb-3">
          <Layers className="w-3.5 h-3.5 text-accent" />
          Gradual Exposure Ladder (Click any module to jump in)
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {CONTENT_MODULES.map((mod, idx) => {
            const ladderStep = EXPOSURE_LADDER[idx];
            const modDone = mod.tasks.filter((t) => checkedTasks[t.id]).length;
            const modComplete = modDone === mod.tasks.length;
            const isSelected = mod.id === activeModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => selectModule(mod.id)}
                className={`text-left p-3.5 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? "bg-accent/10 border-accent shadow-lg shadow-accent/10"
                    : modComplete
                    ? "bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-400"
                    : "bg-surface border-border hover:border-accent/40"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider ${
                      isSelected ? "text-accent" : "text-secondary"
                    }`}
                  >
                    Stage {mod.number}
                  </span>
                  {modComplete ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <span className="text-[10px] font-mono text-secondary">
                      {modDone}/{mod.tasks.length}
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold text-primary truncate">
                  {ladderStep.label}
                </p>
                <p className="text-[11px] text-secondary truncate mt-0.5">
                  {ladderStep.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Module View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        {/* Left: Core Lessons & Pro Tip */}
        <div className="lg:col-span-5 space-y-5">
          <Card className="p-6 bg-surface border-border">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge
                variant="outline"
                className="border-accent/30 text-accent font-mono text-[10px] uppercase tracking-wider"
              >
                Module {activeModule.number} • {activeModule.phase}
              </Badge>
              <span className="text-[11px] font-mono text-secondary">
                {activeModule.duration}
              </span>
            </div>
            <h3 className="text-xl font-bold text-primary mb-2">
              {activeModule.title}
            </h3>
            <p className="text-sm text-secondary leading-relaxed mb-4">
              {activeModule.tagline}
            </p>

            <div className="p-3.5 rounded-xl bg-background/80 border border-border mb-5">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-emerald-400 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Comfort Zone: {activeModule.comfortLevel}
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                <strong className="text-primary">Goal:</strong> {activeModule.goal}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-mono uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-accent" />
                Core Concepts (Tap to expand)
              </p>
              {activeModule.lessons.map((lesson, idx) => {
                const isOpen = !!openLessons[idx];
                return (
                  <div
                    key={lesson.title}
                    className="rounded-xl bg-background/60 border border-border overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleLesson(idx)}
                      className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-surface/60 transition-colors"
                    >
                      <span className="text-xs font-semibold text-primary">
                        {idx + 1}. {lesson.title}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-secondary shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-secondary shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-3.5 pt-0.5 text-xs text-secondary leading-relaxed border-t border-border/50">
                        {lesson.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Pro Tip */}
            <div className="mt-5 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
              <p className="text-[11px] font-mono uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-3.5 h-3.5" />
                Introvert Pro Tip
              </p>
              <p className="text-xs text-secondary leading-relaxed">
                {activeModule.proTip}
              </p>
            </div>
          </Card>

          {/* Module Reflection / Draft Notes */}
          <Card className="p-5 bg-surface border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono uppercase tracking-wider text-secondary flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-accent" />
                Module {activeModule.number} Practice Notes
              </span>
              <span className="text-[10px] font-mono text-secondary">
                Auto-saved locally
              </span>
            </div>
            <textarea
              value={moduleNotes[activeModuleId] || ""}
              onChange={(e) => handleNoteChange(e.target.value)}
              rows={4}
              placeholder="Write 1 thing that sounded good, your best hook idea, or your next recording spot..."
              className="w-full rounded-xl bg-background border border-border p-3 text-xs text-primary placeholder:text-secondary/60 focus:outline-none focus:border-accent resize-y"
            />
          </Card>
        </div>

        {/* Right: Practice Tasks Checklist */}
        <div className="lg:col-span-7">
          <Card className="p-6 bg-surface border-border h-full flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-border">
              <div>
                <h4 className="text-base font-bold text-primary flex items-center gap-2">
                  <Camera className="w-4 h-4 text-accent" />
                  Hands-On Practice Lab ({activeModuleDone}/{activeModuleTotal})
                </h4>
                <p className="text-xs text-secondary mt-0.5">
                  No perfection required—finish each drill once, check it off, and move gently forward.
                </p>
              </div>
              <Badge
                variant="outline"
                className={`font-mono text-xs ${
                  activeModulePercent === 100
                    ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
                    : "border-accent/30 text-accent bg-accent/10"
                }`}
              >
                {activeModulePercent}% Done
              </Badge>
            </div>

            <div className="space-y-3 flex-1">
              {activeModule.tasks.map((task, idx) => {
                const isDone = !!checkedTasks[task.id];
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3.5 ${
                      isDone
                        ? "bg-emerald-500/5 border-emerald-500/30"
                        : "bg-background/60 border-border hover:border-accent/40"
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-secondary/70" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-sm font-semibold ${
                            isDone ? "text-emerald-300 line-through" : "text-primary"
                          }`}
                        >
                          {idx + 1}. {task.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-secondary bg-surface px-2 py-0.5 rounded-full border border-border">
                          <Clock className="w-3 h-3" />
                          {task.time}
                        </span>
                      </div>
                      <p className="text-xs text-secondary leading-relaxed">
                        {task.instruction}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Module Nav */}
            <div className="mt-6 pt-4 border-t border-border flex items-center justify-between gap-3">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                disabled={activeModuleId === 1}
                onClick={() => selectModule(activeModuleId - 1)}
              >
                ← Previous Module
              </Button>
              <span className="text-[11px] font-mono text-secondary hidden sm:inline">
                Module {activeModuleId} of {CONTENT_MODULES.length}
              </span>
              <Button
                type="button"
                size="sm"
                disabled={activeModuleId === CONTENT_MODULES.length}
                onClick={() => selectModule(activeModuleId + 1)}
              >
                Next Module →
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Companion Creator Toolbox */}
      <Card className="p-6 bg-surface border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 pb-4 border-b border-border">
          <div>
            <h3 className="text-lg font-bold text-primary flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Quiet Creator Toolbox &amp; Ready-to-Use Templates
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              Quick warmups, English Reels/Shorts hook formulas, a 45-second script template, and zero-budget gear guide.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "hooks", label: "Hook Bank" },
              { id: "script", label: "45s Script" },
              { id: "ritual", label: "60s Calm Ritual" },
              { id: "gear", label: "Gear & Apps" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setShowToolbox(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  showToolbox === tab.id
                    ? "bg-accent text-white border-accent"
                    : "bg-background text-secondary border-border hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {showToolbox === "hooks" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOOK_FORMULAS.map((hook) => (
              <div
                key={hook.id}
                className="p-4 rounded-xl bg-background/70 border border-border flex flex-col justify-between gap-3"
              >
                <div>
                  <Badge
                    variant="outline"
                    className="text-[10px] font-mono uppercase tracking-wider border-violet-500/30 text-violet-400 mb-2"
                  >
                    {hook.category}
                  </Badge>
                  <p className="text-xs font-medium text-primary leading-relaxed mb-2">
                    &ldquo;{hook.template}&rdquo;
                  </p>
                  <p className="text-[11px] text-secondary italic leading-relaxed">
                    Ex: {hook.example}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(hook.template, hook.id)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-accent hover:underline self-start"
                >
                  {copiedKey === hook.id ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Copied template
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Copy formula
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}

        {showToolbox === "script" && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono text-secondary">
                Introvert-Friendly 45s English Reel / Short Template
              </span>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => copyText(SCRIPT_TEMPLATE_REEL, "script")}
              >
                {copiedKey === "script" ? (
                  <>
                    <Check className="w-3.5 h-3.5 mr-1.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Script
                  </>
                )}
              </Button>
            </div>
            <pre className="p-4 rounded-xl bg-background border border-border text-xs text-primary font-mono whitespace-pre-wrap leading-relaxed">
              {SCRIPT_TEMPLATE_REEL}
            </pre>
          </div>
        )}

        {showToolbox === "ritual" && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-secondary flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                Run this 60-second checklist right before hitting record to calm your nerves:
              </span>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  copyText(
                    PRE_RECORD_RITUAL.map((s, i) => `${i + 1}. ${s}`).join("\n"),
                    "ritual"
                  )
                }
              >
                {copiedKey === "ritual" ? (
                  <>
                    <Check className="w-3.5 h-3.5 mr-1.5" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy Checklist
                  </>
                )}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PRE_RECORD_RITUAL.map((step, i) => (
                <div
                  key={step}
                  className="p-3.5 rounded-xl bg-background/70 border border-border flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-accent/15 text-accent text-xs font-mono font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <p className="text-xs text-primary leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {showToolbox === "gear" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {GEAR_AND_TOOLS.map((group) => (
              <div
                key={group.tier}
                className="p-4 rounded-xl bg-background/70 border border-border"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Wrench className="w-4 h-4 text-accent" />
                  <h4 className="text-sm font-bold text-primary">{group.tier}</h4>
                </div>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="text-xs border-b border-border/40 last:border-b-0 pb-2 last:pb-0"
                    >
                      <p className="font-semibold text-primary">{item.name}</p>
                      <p className="text-secondary mt-0.5">{item.purpose}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </Card>
    </section>
  );
}
