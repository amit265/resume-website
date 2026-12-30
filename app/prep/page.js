"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Flame,
  Clock,
  Briefcase,
  Code2,
  BookOpen,
  Send,
  MessageSquare,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Bell,
  HelpCircle,
  Calendar,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Brain,
  Terminal,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { SiteNav } from "../../components/site-nav";
import { Card } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { PREP_CURRICULUM, PREP_START_DATE } from "../../lib/prep-data";
import { ContentCreatorCourse } from "../../components/content-creator-course";

const COLD_DM_TEMPLATE = `Subject: Shipped React Native Engineer (240K+ users) | Available immediately

Hi [Name],

I saw that [Company Name] is building [mention product or feature]. 

I’m a mobile engineer who has built and shipped 5+ production React Native apps on both the Apple App Store and Google Play (using Expo, New Architecture, TypeScript, and Firebase). Earlier, I independently grew a native Android portfolio to 240,000+ organic users and 54M+ events.

You can test my live apps directly:
- Spinny (Picker Wheel): https://apps.apple.com/us/app/spinny-random-picker-wheel/id6760378786
- AI Icebreaker: https://play.google.com/store/apps/details?id=com.mindcraftlearning.questiongames
- Portfolio & Case Studies: https://amit.coderespite.in

I am available to join immediately and can start contributing production code from day one. Would you be open to a 15-minute introductory conversation this week?

Best regards,
Amit Kumar
+91 8292544765 | amit@coderespite.in`;

const VERBAL_PITCH = `I’m a mobile engineer with roots in native Android development. Between 2018 and 2021, I independently built and published 5 native Android applications, scaling them to over 240,000 organic users and 54 million tracked engagement events, handling everything from architecture to AdMob monetization.

In 2022, I decided to take a focused sabbatical to prepare for the Civil Services (BPSC), where I qualified for the Mains examination three times in a row. That period taught me extreme discipline, analytical rigor, and long-range focus under pressure. Throughout that journey, I stayed hands-on with code, transitioning deeply into TypeScript, the React Native New Architecture, and modern backend tooling.

In 2024, I returned full-time to software engineering at Destya Studio as Lead React Native Developer. I’ve architected and shipped 5+ cross-platform production apps to both Google Play and the Apple App Store, implementing real-time Firestore listeners, Groq and Gemini AI integrations, and automated CI/CD via Expo EAS.

Now, I am looking to bring that full-cycle ownership, fast execution, and native debugging capability to a high-growth team where I can ship high-impact features every week.`;

export default function PrepDashboard() {
  const [activeDay, setActiveDay] = useState(1);
  const [checkedTasks, setCheckedTasks] = useState({});
  const [notes, setNotes] = useState({});
  const [copiedDM, setCopiedDM] = useState(false);
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [showNotifyModal, setShowNotifyModal] = useState(false);
  const [expandedQuestion, setExpandedQuestion] = useState(0);
  const [showMailModal, setShowMailModal] = useState(false);
  const [mailTo, setMailTo] = useState("");
  const [mailSubject, setMailSubject] = useState("Shipped React Native Engineer (240K+ users) | Available immediately");
  const [mailBody, setMailBody] = useState(COLD_DM_TEMPLATE.replace(/^Subject:.*\n\n/, ""));
  const [mailSecret, setMailSecret] = useState("");
  const [mailStatus, setMailStatus] = useState({ loading: false, error: "", success: "" });
  const [showScannerModal, setShowScannerModal] = useState(false);
  const [scanResults, setScanResults] = useState([]);
  const [scanLoading, setScanLoading] = useState(false);
  const [scanError, setScanError] = useState("");
  const [sentJobs, setSentJobs] = useState([]);

  const handleScanJobs = async (e) => {
    if (e) e.preventDefault();
    setScanLoading(true);
    setScanError("");
    try {
      const res = await fetch("/api/scan-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: mailSecret }),
      });
      const data = await res.json();
      if (!res.ok) {
        setScanError(data.error || "Failed to scan jobs.");
      } else {
        setScanResults(data.jobs || []);
      }
    } catch (err) {
      setScanError(err?.message || "Network error.");
    } finally {
      setScanLoading(false);
    }
  };

  const openMailForJob = (job) => {
    setMailTo(job.contactEmail || "");
    setMailSubject(job.pitch?.subject || "");
    setMailBody(job.pitch?.body || "");
    setMailStatus({ loading: false, error: "", success: "" });
    setShowScannerModal(false);
    setShowMailModal(true);
  };

  const handleSendEmail = async (e) => {
    e.preventDefault();
    setMailStatus({ loading: true, error: "", success: "" });
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: mailTo.trim(),
          subject: mailSubject.trim(),
          body: mailBody,
          secret: mailSecret,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMailStatus({ loading: false, error: data.error || "Failed to send.", success: "" });
      } else {
        const entry = {
          to: mailTo.trim().toLowerCase(),
          subject: mailSubject.trim(),
          sentAt: new Date().toISOString(),
        };
        setSentJobs((prev) => {
          const next = [entry, ...prev];
          try {
            localStorage.setItem("amit_sent_jobs", JSON.stringify(next));
          } catch (e) {}
          return next;
        });
        setMailStatus({ loading: false, error: "", success: `Sent! (ID: ${data.messageId})` });
        setMailTo("");
      }
    } catch (err) {
      setMailStatus({ loading: false, error: err?.message || "Network error.", success: "" });
    }
  };

  // Auto-detect today's date and match to curriculum
  useEffect(() => {
    try {
      const todayISO = new Date().toISOString().split("T")[0];
      const foundDay = PREP_CURRICULUM.find((d) => d.date === todayISO);

      const savedDay = localStorage.getItem("amit_prep_active_day");
      if (savedDay) {
        setActiveDay(Number(savedDay));
      } else if (foundDay) {
        setActiveDay(foundDay.day);
      }

      const savedTasks = localStorage.getItem("amit_prep_tasks");
      if (savedTasks) setCheckedTasks(JSON.parse(savedTasks));

      const savedNotes = localStorage.getItem("amit_prep_notes");
      if (savedNotes) setNotes(JSON.parse(savedNotes));

      const savedSent = localStorage.getItem("amit_sent_jobs");
      if (savedSent) setSentJobs(JSON.parse(savedSent));
    } catch (e) {
      console.error("Failed to load prep state", e);
    }
  }, []);

  const toggleTask = (taskId) => {
    setCheckedTasks((prev) => {
      const next = { ...prev, [taskId]: !prev[taskId] };
      try {
        localStorage.setItem("amit_prep_tasks", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const handleDaySelect = (dayNum) => {
    setActiveDay(dayNum);
    try {
      localStorage.setItem("amit_prep_active_day", dayNum.toString());
    } catch (e) {}
  };

  const handleNoteChange = (text) => {
    setNotes((prev) => {
      const next = { ...prev, [activeDay]: text };
      try {
        localStorage.setItem("amit_prep_notes", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === "dm") {
      setCopiedDM(true);
      setTimeout(() => setCopiedDM(false), 2000);
    } else {
      setCopiedPitch(true);
      setTimeout(() => setCopiedPitch(false), 2000);
    }
  };

  // Calculations
  const totalTasks = PREP_CURRICULUM.length * 6; // 6 tasks per day
  const completedTasksCount = Object.values(checkedTasks).filter(Boolean).length;
  const progressPercentage = Math.round((completedTasksCount / totalTasks) * 100);

  const currentDayData =
    PREP_CURRICULUM.find((d) => d.day === activeDay) || PREP_CURRICULUM[0];

  const todayISO = new Date().toISOString().split("T")[0];
  const isCurrentToday = currentDayData.date === todayISO;

  const dayTaskKeys = {
    dsa: `day-${activeDay}-dsa`,
    interview: `day-${activeDay}-interview`,
    rn: `day-${activeDay}-rn`,
    apps: `day-${activeDay}-apps`,
    dms: `day-${activeDay}-dms`,
    ai: `day-${activeDay}-ai`,
  };

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-24">
      <SiteNav activePath="/prep" />

      {/* Header Banner */}
      <header className="pt-32 pb-8 px-6 max-w-7xl mx-auto border-b border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono">
                <Flame className="w-3.5 h-3.5 mr-1 inline fill-accent" />
                30-Day Sprint to Job Offer
              </Badge>
              <Badge variant="outline" className="bg-surface border-border font-mono text-secondary">
                <Calendar className="w-3.5 h-3.5 mr-1 inline" />
                Starts Today: Wed, Dec 23, 2026
              </Badge>
              <span className="text-secondary text-sm">Target Offer by: Jan 21, 2027</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
              Mission Control <span className="text-accent">Prep Dashboard</span>
            </h1>
            <p className="text-secondary text-base mt-2 max-w-2xl">
              Strict daily accountability engine. Core JS/DSA, live interview flashcard drills, machine coding, outbound applications, and bedtime AI reading.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-2">
            <Link
              href="/prep/knowledge"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-500/15 border border-teal-500/30 text-teal-400 hover:bg-teal-500/25 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Knowledge Vault (176 Topics)
            </Link>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowScannerModal(true)}
              className="text-xs border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10"
            >
              <Briefcase className="w-3.5 h-3.5 mr-1" />
              Scan Live Jobs
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setMailStatus({ loading: false, error: "", success: "" });
                setShowMailModal(true);
              }}
              className="text-xs border-accent/40 text-accent hover:bg-accent/10"
            >
              <Send className="w-3.5 h-3.5 mr-1" />
              Send Direct Mail
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => copyToClipboard(COLD_DM_TEMPLATE, "dm")}
              className="text-xs"
            >
              {copiedDM ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
              {copiedDM ? "Copied DM!" : "Copy Cold Outreach DM"}
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => copyToClipboard(VERBAL_PITCH, "pitch")}
              className="text-xs"
            >
              {copiedPitch ? <Check className="w-3.5 h-3.5 mr-1 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
              {copiedPitch ? "Copied Pitch!" : "Copy 60s Pitch"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowNotifyModal(true)}
              className="text-xs border-border"
            >
              <Bell className="w-3.5 h-3.5 mr-1 text-accent" />
              Desktop Reminders
            </Button>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-8 pt-6 border-t border-border/50">
          <div className="flex justify-between items-center text-xs font-mono mb-2">
            <span className="text-secondary uppercase tracking-widest">
              Overall Progress: {completedTasksCount} / {totalTasks} Tasks
            </span>
            <span className="text-accent font-bold text-sm">{progressPercentage}% Complete</span>
          </div>
          <div className="w-full bg-surface h-3 rounded-full overflow-hidden border border-border">
            <div
              className="bg-accent h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: 30-Day Selector Strip (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Day Grid Picker with Real Calendar Dates */}
          <Card className="p-6 bg-surface/50 border-border">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-base flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" /> Calendar Timeline
              </h3>
              <span className="text-xs font-mono text-secondary">
                Day {activeDay} of 30
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {PREP_CURRICULUM.map((dayItem) => {
                const isSelected = dayItem.day === activeDay;
                const isDayToday = dayItem.date === todayISO;
                const dsaDone = checkedTasks[`day-${dayItem.day}-dsa`];
                const intDone = checkedTasks[`day-${dayItem.day}-interview`];
                const rnDone = checkedTasks[`day-${dayItem.day}-rn`];
                const appsDone = checkedTasks[`day-${dayItem.day}-apps`];
                const isFullyDone = dsaDone && intDone && rnDone && appsDone;

                return (
                  <button
                    key={dayItem.day}
                    onClick={() => handleDaySelect(dayItem.day)}
                    className={`h-14 rounded-xl font-mono text-xs font-bold transition-all relative flex flex-col items-center justify-center border cursor-pointer ${
                      isSelected
                        ? "bg-accent text-white border-accent shadow-md scale-105 z-10"
                        : isDayToday
                        ? "bg-accent/15 border-accent text-accent ring-1 ring-accent"
                        : isFullyDone
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 hover:border-emerald-500"
                        : "bg-surface border-border text-secondary hover:text-primary hover:border-border/80"
                    }`}
                  >
                    <span className="text-[11px]">D{dayItem.day}</span>
                    <span className="text-[9px] font-normal opacity-80">{dayItem.formattedDate.split(", ")[1]}</span>
                    {isDayToday && !isSelected && (
                      <span className="text-[8px] uppercase tracking-tighter text-accent font-bold mt-0.5">TODAY</span>
                    )}
                    {isFullyDone && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-1 right-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Daily Schedule Card with Interview Practice */}
          <Card className="p-6 bg-surface/50 border-border">
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" /> Daily Time Blocks
            </h3>
            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-surface border border-border/70">
                <div className="flex justify-between text-accent font-mono font-bold mb-1">
                  <span>09:00 AM – 11:30 AM</span>
                  <span>2.5 hrs</span>
                </div>
                <p className="text-primary font-semibold">Core JS Runtime &amp; Practical DSA</p>
                <p className="text-secondary mt-0.5">Solve 2 algorithmic problems from scratch.</p>
              </div>

              {/* Dedicated Interview Practice Slot */}
              <div className="p-3 rounded-xl bg-accent/5 border border-accent/30">
                <div className="flex justify-between text-accent font-mono font-bold mb-1">
                  <span>11:30 AM – 12:30 PM</span>
                  <span>1.0 hr</span>
                </div>
                <p className="text-primary font-semibold flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-accent" /> Live Interview Practice &amp; Questions
                </p>
                <p className="text-secondary mt-0.5">Rehearse today's 3 mock questions and verbal story out loud.</p>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border/70">
                <div className="flex justify-between text-secondary font-mono font-bold mb-1">
                  <span>12:30 PM – 01:30 PM</span>
                  <span>1.0 hr</span>
                </div>
                <p className="text-primary font-semibold">Lunch &amp; Reset</p>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border/70">
                <div className="flex justify-between text-accent font-mono font-bold mb-1">
                  <span>01:30 PM – 04:00 PM</span>
                  <span>2.5 hrs</span>
                </div>
                <p className="text-primary font-semibold">React Native Machine Coding</p>
                <p className="text-secondary mt-0.5">Build today's component or screen from scratch.</p>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border/70">
                <div className="flex justify-between text-emerald-400 font-mono font-bold mb-1">
                  <span>04:00 PM – 05:30 PM</span>
                  <span>1.5 hrs</span>
                </div>
                <p className="text-primary font-semibold">Outbound: 15 Apps + 5 Founder DMs</p>
                <p className="text-secondary mt-0.5">Apply on Cutshort, Wellfound, Instahyre, LinkedIn.</p>
              </div>

              <div className="p-3 rounded-xl bg-surface border border-border/70">
                <div className="flex justify-between text-secondary font-mono font-bold mb-1">
                  <span>06:00 PM Onwards</span>
                  <span>Creative</span>
                </div>
                <p className="text-primary font-semibold">YouTube &amp; Instagram Content Creation</p>
              </div>
            </div>
          </Card>

          {/* Direct Application Portals */}
          <Card className="p-6 bg-surface/50 border-border">
            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-accent" /> Fast-Hiring Portals
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://wellfound.com/jobs"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-surface border border-border hover:border-accent text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                Wellfound <ExternalLink className="w-3 h-3 text-secondary" />
              </a>
              <a
                href="https://cutshort.io"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-surface border border-border hover:border-accent text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                Cutshort.io <ExternalLink className="w-3 h-3 text-secondary" />
              </a>
              <a
                href="https://www.instahyre.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-surface border border-border hover:border-accent text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                Instahyre <ExternalLink className="w-3 h-3 text-secondary" />
              </a>
              <a
                href="https://www.linkedin.com/jobs/search/?keywords=React%20Native%20Developer&f_TPR=r86400"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-surface border border-border hover:border-accent text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                LinkedIn (24h) <ExternalLink className="w-3 h-3 text-secondary" />
              </a>
            </div>
          </Card>
        </div>

        {/* Right Column: Selected Day Tasks & Checklist (lg:col-span-8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Day Title & Navigation */}
          <Card className="p-8 bg-surface border-border">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <Badge variant="outline" className="bg-accent/10 border-accent text-accent">
                    Week {currentDayData.week} • Day {currentDayData.day}
                  </Badge>
                  <Badge variant="outline" className="bg-surface border-border font-mono text-primary">
                    <Calendar className="w-3 h-3 mr-1 inline text-accent" />
                    {currentDayData.formattedDate}, 2026
                  </Badge>
                  {isCurrentToday && (
                    <Badge variant="primary" className="bg-emerald-500 text-black font-bold uppercase text-[10px]">
                      TODAY'S TARGET
                    </Badge>
                  )}
                  <span className="text-secondary text-xs uppercase font-mono tracking-wider ml-1">
                    {currentDayData.phase}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primary">
                  {currentDayData.title}
                </h2>
              </div>

              {/* Day Nav Buttons */}
              <div className="flex items-center gap-2 self-start md:self-auto">
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={activeDay <= 1}
                  onClick={() => handleDaySelect(activeDay - 1)}
                >
                  <ArrowLeft className="w-4 h-4 mr-1" /> Prev
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={activeDay >= 30}
                  onClick={() => handleDaySelect(activeDay + 1)}
                >
                  Next <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            {/* Checklist Items for Selected Day */}
            <div className="mt-8 space-y-6">

              {/* Task 1: Morning DSA */}
              <div
                onClick={() => toggleTask(dayTaskKeys.dsa)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                  checkedTasks[dayTaskKeys.dsa]
                    ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400"
                    : "bg-surface/60 border-border hover:border-border/80"
                }`}
              >
                <div className="mt-1">
                  {checkedTasks[dayTaskKeys.dsa] ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle className="w-6 h-6 text-secondary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-bold">
                      09:00 AM – 11:30 AM • Core JS &amp; Practical DSA
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-primary mb-2">
                    {currentDayData.morningDSA.topic}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-secondary mb-4">
                    {currentDayData.morningDSA.drills.map((drill, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent mt-0.5">•</span>
                        <span>{drill}</span>
                      </li>
                    ))}
                  </ul>
                  {currentDayData.morningDSA.links.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
                      {currentDayData.morningDSA.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:underline bg-accent/5 px-2.5 py-1 rounded-md border border-accent/20"
                        >
                          {link.label} <ExternalLink className="w-3 h-3" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Task 2: Dedicated Live Interview Questions & Practice */}
              <div className="p-6 rounded-2xl border border-border bg-surface/80">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4 pb-4 border-b border-border/70">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-accent" />
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-accent font-bold block">
                        {currentDayData.interviewPractice.slot}
                      </span>
                      <h4 className="text-lg font-bold text-primary">
                        Today's 3 Live Interview Questions
                      </h4>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleTask(dayTaskKeys.interview)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      checkedTasks[dayTaskKeys.interview]
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40"
                        : "bg-surface border border-border text-secondary hover:text-primary hover:border-accent"
                    }`}
                  >
                    {checkedTasks[dayTaskKeys.interview] ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Circle className="w-4 h-4" />
                    )}
                    {checkedTasks[dayTaskKeys.interview] ? "Practiced Aloud!" : "Mark Rehearsed"}
                  </button>
                </div>

                <p className="text-xs text-secondary mb-4 italic">
                  💡 Speak answers aloud with a stopwatch. Do not read in your head. Interviewers test your spoken structure and clarity.
                </p>

                {/* Question Accordion Cards */}
                <div className="space-y-3">
                  {currentDayData.interviewPractice.questions.map((q, qIndex) => {
                    const isExpanded = expandedQuestion === qIndex;
                    return (
                      <div
                        key={qIndex}
                        className="rounded-xl border border-border bg-surface overflow-hidden transition-all"
                      >
                        <button
                          onClick={() => setExpandedQuestion(isExpanded ? -1 : qIndex)}
                          className="w-full text-left p-4 flex items-start justify-between gap-4 hover:bg-surface-hover transition-colors cursor-pointer"
                        >
                          <div className="flex items-start gap-3">
                            <Badge
                              variant="outline"
                              className={`text-[10px] uppercase font-mono tracking-wider shrink-0 mt-0.5 ${
                                q.type === "React Native"
                                  ? "border-blue-500/30 text-blue-400 bg-blue-500/10"
                                  : q.type === "JavaScript"
                                  ? "border-amber-500/30 text-amber-400 bg-amber-500/10"
                                  : "border-purple-500/30 text-purple-400 bg-purple-500/10"
                              }`}
                            >
                              {q.type}
                            </Badge>
                            <span className="font-semibold text-primary text-sm leading-snug">
                              {q.question}
                            </span>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-secondary shrink-0 mt-1" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-secondary shrink-0 mt-1" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="px-4 pb-4 pt-2 border-t border-border/50 text-xs space-y-3 bg-surface/40">
                            <div>
                              <span className="text-secondary font-mono uppercase tracking-wider text-[10px] block mb-1.5 font-bold">
                                Key Points to State Aloud:
                              </span>
                              <ul className="space-y-1 text-secondary">
                                {q.keyPoints.map((pt, ptIdx) => (
                                  <li key={ptIdx} className="flex items-start gap-2">
                                    <span className="text-accent mt-0.5">▸</span>
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {q.trap && (
                              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 flex items-start gap-2">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                                <span>
                                  <strong>Avoid this trap:</strong> {q.trap}
                                </span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Task 3: Machine Coding */}
              <div
                onClick={() => toggleTask(dayTaskKeys.rn)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                  checkedTasks[dayTaskKeys.rn]
                    ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400"
                    : "bg-surface/60 border-border hover:border-border/80"
                }`}
              >
                <div className="mt-1">
                  {checkedTasks[dayTaskKeys.rn] ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
                  ) : (
                    <Circle className="w-6 h-6 text-secondary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs uppercase tracking-wider text-accent font-bold">
                      01:30 PM – 04:00 PM • React Native Machine Coding
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-primary mb-2">
                    {currentDayData.afternoonRN.topic}
                  </h4>
                  <p className="text-sm text-secondary leading-relaxed mb-4">
                    {currentDayData.afternoonRN.task}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {currentDayData.afternoonRN.keySkills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Task 4 & 5: Outbound Pipeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 15 Applications */}
                <div
                  onClick={() => toggleTask(dayTaskKeys.apps)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    checkedTasks[dayTaskKeys.apps]
                      ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400"
                      : "bg-surface/60 border-border hover:border-border/80"
                  }`}
                >
                  <div className="mt-0.5">
                    {checkedTasks[dayTaskKeys.apps] ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-secondary" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-emerald-400 font-bold block mb-1">
                      04:00 PM – 05:30 PM
                    </span>
                    <h5 className="font-bold text-primary text-sm mb-1">
                      Send {currentDayData.outbound.appsGoal} Targeted Applications
                    </h5>
                    <p className="text-xs text-secondary">
                      Apply via Wellfound, Cutshort, Instahyre, and LinkedIn. Attach 1-page PDF.
                    </p>
                  </div>
                </div>

                {/* 5 Founder DMs */}
                <div
                  onClick={() => toggleTask(dayTaskKeys.dms)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                    checkedTasks[dayTaskKeys.dms]
                      ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400"
                      : "bg-surface/60 border-border hover:border-border/80"
                  }`}
                >
                  <div className="mt-0.5">
                    {checkedTasks[dayTaskKeys.dms] ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-secondary" />
                    )}
                  </div>
                  <div>
                    <span className="font-mono text-xs text-emerald-400 font-bold block mb-1">
                      Direct Founder Outreach
                    </span>
                    <h5 className="font-bold text-primary text-sm mb-1">
                      Send {currentDayData.outbound.dmsGoal} Cold DMs / Emails
                    </h5>
                    <p className="text-xs text-secondary">
                      Reach founders/CTOs with live Play Store &amp; App Store links.
                    </p>
                  </div>
                </div>
              </div>

              {/* Task 6: Bedtime AI Reading */}
              <div
                onClick={() => toggleTask(dayTaskKeys.ai)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                  checkedTasks[dayTaskKeys.ai]
                    ? "bg-emerald-500/5 border-emerald-500/30 text-emerald-400"
                    : "bg-surface/60 border-border hover:border-border/80"
                }`}
              >
                <div className="mt-0.5">
                  {checkedTasks[dayTaskKeys.ai] ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-secondary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent font-bold block mb-1">
                      Bedtime Reading (AI Odyssey)
                    </span>
                    <Link
                      href="/prep/reading/ai"
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs text-accent hover:underline flex items-center gap-1 font-mono"
                    >
                      Open Handbook <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                  <h5 className="font-bold text-primary text-sm mb-1">
                    {currentDayData.bedtimeAI}
                  </h5>
                  <p className="text-xs text-secondary">
                    Read chapter tonight in the private AI Masterclass handbook.
                  </p>
                </div>
              </div>

            </div>

            {/* Daily Reflection & Notes */}
            <div className="mt-8 pt-6 border-t border-border">
              <label className="block text-xs font-mono uppercase tracking-wider text-secondary mb-2">
                Day {activeDay} Notes, Blockers &amp; Links Solved (Saved Locally)
              </label>
              <textarea
                value={notes[activeDay] || ""}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Log problem solutions, recruiter replies, or key interview learnings for today..."
                rows={4}
                className="w-full bg-background border border-border rounded-xl p-4 text-sm text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
              />
            </div>
          </Card>
        </div>

      </div>

      {/* Private Revision Vault & Reading Material */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-12 border-t border-border/80">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-mono mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Private Vault • Search Engine Excluded</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-primary">
              Interview &amp; Knowledge Revision Handbooks
            </h2>
            <p className="text-secondary text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Curated masterclasses, question banks, behavioral frameworks, and live coding cheatsheets. Bookmarked and unlisted so you can revise anytime from phone or laptop without public indexation.
            </p>
          </div>
          <div className="text-xs font-mono text-secondary/70 bg-surface/50 border border-border px-3.5 py-2 rounded-xl shrink-0">
            robots.txt: <code>Disallow: /prep</code>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* AI Masterclass */}
          <Link
            href="/prep/reading/ai"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-purple-500/30 text-purple-400">
                  Bedtime Reading
                </Badge>
                <span className="text-[10px] font-mono text-secondary">8 Acts</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                AI Masterclass: Foundations to Frontier
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                From Turing &amp; 1950 Perceptrons to Transformers, GPTs, RLHF, o1/R1 reasoning models, and edge AI on mobile devices.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>Read AI Handbook</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* AI Engineering 15-Topic Playbook */}
          <Link
            href="/prep/reading/ai-engineering"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 text-accent flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-accent/30 text-accent">
                  AI Engineering
                </Badge>
                <span className="text-[10px] font-mono text-secondary">15 Deep Dives</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                AI Engineering Playbook: Explained Simply
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                RAG, MCP, Vector DBs, AI Agents, Memory, A2A, LLMs, Evals, Fine-Tuning, Context Engineering, Multi-Agents &amp; Scaling to 1M users — with analogies and code examples.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>Open 15-Topic Playbook</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Technical Playbook */}
          <Link
            href="/prep/reading/technical-qa"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-blue-500/30 text-blue-400">
                  Tech Q&amp;A
                </Badge>
                <span className="text-[10px] font-mono text-secondary">35+ Questions</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                React Native Technical Interview Playbook
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                JSI, Fabric, TurboModules, Hermes garbage collection, FlatList 60fps virtualization, memory profiling, and offline sync.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>Open Tech Playbook</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Behavioral Scriptbook */}
          <Link
            href="/prep/reading/behavioral-guide"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-emerald-500/30 text-emerald-400">
                  Verbal Scripts
                </Badge>
                <span className="text-[10px] font-mono text-secondary">HR • EM • Founder</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                Personal Pitch &amp; BPSC Sabbatical Guide
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                Exact word-for-word scripts for your 60-second intro, explaining the 2022–2024 sabbatical with authority, Destya Studio, and salary talk.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>Open Scriptbook</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Coding Patterns */}
          <Link
            href="/prep/reading/coding-patterns"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Terminal className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-amber-500/30 text-amber-400">
                  Machine Coding
                </Badge>
                <span className="text-[10px] font-mono text-secondary">Polyfills &amp; DSA</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                Core Coding Patterns &amp; Polyfills
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                Debounce, Throttle, custom Promise.all, Concurrency Queue (p-limit), Two Pointers, Sliding Window, and Monotonic Stack in JS.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>View Cheatsheet</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>

          {/* Knowledge Vault */}
          <Link
            href="/prep/knowledge"
            className="group p-6 rounded-2xl bg-surface border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-teal-500/30 text-teal-400">
                  Knowledge Vault
                </Badge>
                <span className="text-[10px] font-mono text-secondary">176 Topics • 9 Fields</span>
              </div>
              <h3 className="text-lg font-bold text-primary group-hover:text-accent transition-colors mb-2">
                Polymath Knowledge Vault
              </h3>
              <p className="text-xs text-secondary leading-relaxed mb-4">
                Psychology, Economics, History, Geopolitics, Politics, Linguistics, Science, IT, and Earth Science—bite-sized with real-world examples.
              </p>
            </div>
            <div className="pt-4 border-t border-border/50 flex items-center justify-between text-xs font-bold text-accent group-hover:translate-x-1 transition-transform">
              <span>Explore 176 Topics</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </Link>
        </div>
      </div>

      {/* Voice & On-Camera Content Creation Course (Self-Paced, Introvert-Friendly) */}
      <ContentCreatorCourse />

      {/* Desktop Notification Helper Modal */}
      {showNotifyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-lg w-full p-8 bg-surface border-border shadow-2xl relative">
            <h3 className="text-2xl font-bold mb-3 flex items-center gap-2">
              <Bell className="w-6 h-6 text-accent" /> Desktop Linux Cron Reminders
            </h3>
            <p className="text-secondary text-sm leading-relaxed mb-6">
              Active reminders installed on your system at 9:00 AM, 11:30 AM (Interview Practice), 1:30 PM, 4:00 PM, and 5:30 PM so you never lose track of time.
            </p>
            <div className="bg-background border border-border p-4 rounded-xl font-mono text-xs text-accent mb-6 overflow-x-auto">
              bash ./scripts/setup-cron.sh
            </div>
            <p className="text-secondary text-xs mb-6">
              Runs native <code>notify-send</code> popups directly onto your screen.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowNotifyModal(false)}>
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Direct Mail Composer Modal */}
      {showMailModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full p-6 sm:p-8 bg-surface border-border shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-1 flex items-center gap-2">
              <Send className="w-5 h-5 text-accent" /> Direct Mail Composer
            </h3>
            <p className="text-secondary text-xs mb-5">
              Sends via your configured SMTP (<code className="text-accent">amit@coderespite.in</code>) using <code className="text-accent">/api/send-email</code>.
            </p>
            <form onSubmit={handleSendEmail} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-secondary mb-1">To (Recruiter / Founder Email)</label>
                  <input
                    type="email"
                    required
                    value={mailTo}
                    onChange={(e) => setMailTo(e.target.value)}
                    placeholder="founder@company.com"
                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-primary focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-secondary mb-1">Passcode (EMAIL_SECRET)</label>
                  <input
                    type="password"
                    required
                    value={mailSecret}
                    onChange={(e) => setMailSecret(e.target.value)}
                    placeholder="Your secret passcode"
                    className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-primary focus:outline-none focus:border-accent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-mono text-secondary mb-1">Subject</label>
                <input
                  type="text"
                  required
                  value={mailSubject}
                  onChange={(e) => setMailSubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-sm text-primary focus:outline-none focus:border-accent"
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-secondary mb-1">Body</label>
                <textarea
                  rows={10}
                  required
                  value={mailBody}
                  onChange={(e) => setMailBody(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-background border border-border text-xs sm:text-sm text-primary font-mono focus:outline-none focus:border-accent"
                />
              </div>

              {mailStatus.error && (
                <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                  {mailStatus.error}
                </p>
              )}
              {mailStatus.success && (
                <p className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-3 py-2">
                  {mailStatus.success}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowMailModal(false)}
                >
                  Close
                </Button>
                <Button type="submit" disabled={mailStatus.loading}>
                  {mailStatus.loading ? "Sending..." : "Send Email"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* Live Job Scanner Modal */}
      {showScannerModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-3xl w-full p-6 sm:p-8 bg-surface border-border shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-emerald-400" /> Live Job Scanner
              </h3>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setShowScannerModal(false)}
              >
                Close
              </Button>
            </div>
            <p className="text-secondary text-xs mb-5">
              Scans RemoteOK, Remotive, and Arbeitnow for React Native, Expo, Mobile, and TypeScript roles, then drafts a tailored pitch for each match.
            </p>

            <form onSubmit={handleScanJobs} className="flex flex-col sm:flex-row gap-3 mb-6">
              <input
                type="password"
                required
                value={mailSecret}
                onChange={(e) => setMailSecret(e.target.value)}
                placeholder="Enter passcode (EMAIL_SECRET)"
                className="flex-1 px-3 py-2 rounded-lg bg-background border border-border text-sm text-primary focus:outline-none focus:border-accent"
              />
              <Button type="submit" disabled={scanLoading}>
                {scanLoading ? "Scanning..." : "Scan Live Jobs"}
              </Button>
            </form>

            {scanError && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2 mb-4">
                {scanError}
              </p>
            )}

            {scanResults.length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-mono text-secondary">
                  Showing top {scanResults.length} matched roles:
                </p>
                {scanResults.map((job) => (
                  <div
                    key={job.id}
                    className="p-4 rounded-xl bg-background/70 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge variant="outline" className="text-[10px] font-mono border-emerald-500/30 text-emerald-400">
                          {job.source} • Score {job.score}
                        </Badge>
                        {job.date && (
                          <Badge variant="outline" className="text-[10px] font-mono border-border text-secondary">
                            {String(job.date).slice(0, 10)}
                          </Badge>
                        )}
                        {job.contactEmail && (
                          <Badge variant="outline" className="text-[10px] font-mono border-accent/30 text-accent">
                            {job.contactEmail}
                          </Badge>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-primary truncate">{job.title}</h4>
                      <p className="text-xs text-secondary">{job.company}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {job.url && (
                        <a
                          href={job.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs border border-border text-secondary hover:text-primary"
                        >
                          Apply <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => openMailForJob(job)}
                        className="text-xs"
                      >
                        <Send className="w-3 h-3 mr-1" />
                        Draft &amp; Send
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
