import Link from "next/link";
import { ArrowLeft, UserCheck, MessageSquare, ShieldAlert, Award, TrendingUp, DollarSign } from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const metadata = {
  title: "Personal Story & Behavioral Interview Playbook | Amit Kumar",
  robots: { index: false, follow: false },
};

export default function BehavioralGuidePage() {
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
            <UserCheck className="w-3 h-3 mr-1 inline" /> Behavioral &amp; Narrative Playbook
          </Badge>
          <span className="text-secondary text-xs font-mono">Word-for-Word Verbal Scripts</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          The Personal Story &amp; <span className="text-accent">Behavioral Playbook</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed">
          How to answer the critical non-technical questions that decide hiring outcomes: the 60-second career elevator pitch, positioning the BPSC sabbatical with pride, explaining your Destya Studio role, and negotiating compensation.
        </p>
      </header>

      {/* Main Playbook Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 space-y-16">

        {/* Section 1: The 60-Second Verbal Pitch */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <Award className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-primary tracking-tight">
              1. "Tell Me About Yourself" (The 60-Second Script)
            </h2>
          </div>
          <p className="text-secondary text-sm">
            Deliver this with calm, confident energy. Do not rush. Hit the numbers clearly:
          </p>

          <Card className="p-6 md:p-8 bg-surface border-border font-serif text-base text-primary leading-relaxed border-l-4 border-l-accent">
            "I’m a mobile engineer with roots in native Android development. Between 2018 and 2021, I independently built and published five native Android applications, scaling them to over 240,000 organic users and 54 million tracked engagement events, handling everything from architecture to AdMob monetization.
            <br /><br />
            In 2022, I decided to take a focused sabbatical to prepare for the Civil Services (BPSC), where I qualified for the Mains examination three times in a row. That period taught me extreme discipline, analytical rigor, and long-range focus under pressure. Throughout that journey, I stayed hands-on with code, transitioning deeply into TypeScript, the React Native New Architecture, and modern backend tooling.
            <br /><br />
            In 2024, I returned full-time to software engineering at Destya Studio as Lead React Native Developer. I’ve architected and shipped 5+ cross-platform production apps to both Google Play and the Apple App Store, implementing real-time Firestore listeners, Groq and Gemini AI integrations, and automated CI/CD via Expo EAS.
            <br /><br />
            Now, I am looking to bring that full-cycle ownership, fast execution, and native debugging capability to a high-growth team where I can ship high-impact features every week."
          </Card>
        </section>

        {/* Section 2: The BPSC Sabbatical Playbook */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <ShieldAlert className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-primary tracking-tight">
              2. How to Address the 2022–2024 BPSC Sabbatical
            </h2>
          </div>
          <p className="text-secondary text-sm">
            Interviewers will ask: <em>"Why did you leave software for 2 years, and why are you coming back now?"</em> Here are the three tailored angles:
          </p>

          <div className="space-y-4">
            <Card className="p-6 bg-surface/70 border-border">
              <span className="text-xs font-mono uppercase text-accent font-bold block mb-1">To an HR / Recruiter Screener:</span>
              <p className="text-sm text-secondary leading-relaxed">
                "I wanted to test myself at the highest level of state civil services. Qualifying for the BPSC Mains exam in three consecutive attempts placed me in the top percentile of analytical test-takers and built incredible stamina. But software engineering has always been my true craft. I coded consistently throughout that period, and returning full-time to ship 5+ production apps confirmed that building digital products is where I create the most value."
              </p>
            </Card>

            <Card className="p-6 bg-surface/70 border-border">
              <span className="text-xs font-mono uppercase text-accent font-bold block mb-1">To a Technical Engineering Manager:</span>
              <p className="text-sm text-secondary leading-relaxed">
                "The sabbatical gave me an opportunity to step back and re-architect my technical foundation. Rather than just churning sprint tickets, I did deep dives into the modern TypeScript ecosystem, React Native's New Architecture (JSI and Fabric), and backend system design. That self-directed rigor is why I was able to step straight into Destya Studio as Lead Developer and immediately ship production apps with 99.5%+ crash-free metrics."
              </p>
            </Card>

            <Card className="p-6 bg-surface/70 border-border">
              <span className="text-xs font-mono uppercase text-accent font-bold block mb-1">To a Startup Founder / CEO:</span>
              <p className="text-sm text-secondary leading-relaxed">
                "BPSC taught me resilience. You don't clear three consecutive Mains exams without relentless work ethic and structured problem-solving under pressure. Startups move fast, face uncertainty, and require engineers who don't crack when production bugs emerge. That discipline directly translates into how I ship code every single day."
              </p>
            </Card>
          </div>
        </section>

        {/* Section 3: Destya Studio & Transition */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-primary tracking-tight">
              3. "Why Are You Looking to Move From Destya Studio?"
            </h2>
          </div>
          <Card className="p-6 bg-surface/70 border-border space-y-3">
            <p className="text-sm text-secondary leading-relaxed">
              "At Destya Studio, I owned the mobile engineering stack from day one—shipping five production apps across Android and iOS, setting up automated CI/CD, and integrating AI and real-time Firestore listeners.
              <br /><br />
              As a boutique product studio, our focus has been launching initial products. Now, I want to take that architectural foundation and focus deeply on a single core product at scale—working with a dedicated product and design team to iterate on retention, performance profiling, and shipping high-impact features every sprint."
            </p>
            <p className="text-xs text-accent font-mono">
              💡 Highlights that you loved shipping, but are ready to commit your full energy to their product roadmap.
            </p>
          </Card>
        </section>

        {/* Section 4: Enterprise vs Indie Ownership */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <UserCheck className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-primary tracking-tight">
              4. "You Haven't Worked in a 100-Person Team. How Will You Adapt?"
            </h2>
          </div>
          <Card className="p-6 bg-surface/70 border-border space-y-3">
            <p className="text-sm text-secondary leading-relaxed">
              "Engineers who have only worked in giant enterprise teams are often used to specialized silos: someone else configures Gradle, someone else manages store submissions, someone else monitors Sentry.
              <br /><br />
              Because I’ve owned apps end-to-end—scaling to 240,000+ users, debugging native Java build crashes, and handling App Store review rejections—I bring broad contextual empathy. I write clean, well-tested TypeScript with Jest, document architectural decisions clearly, and communicate proactively so product managers and backend teams never have to wonder about mobile release status."
            </p>
          </Card>
        </section>

        {/* Section 5: Salary Negotiation */}
        <section className="space-y-6">
          <div className="flex items-center gap-2 pb-2 border-b border-border">
            <DollarSign className="w-5 h-5 text-accent" />
            <h2 className="text-2xl font-bold text-primary tracking-tight">
              5. The Salary Negotiation &amp; Closing Playbook
            </h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-surface border border-border">
              <strong className="text-primary text-sm">Rule 1: Never Give the First Number</strong>
              <p className="text-xs text-secondary mt-1">
                When asked: <em>"What are your salary expectations?"</em><br />
                Answer: <em>"I'm primarily focused on finding the right team and an engineering environment where I can ship high-impact features immediately. What is the budgeted range for this role based on the seniority you're evaluating?"</em>
              </p>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-border">
              <strong className="text-primary text-sm">Rule 2: Anchor to Market Value</strong>
              <p className="text-xs text-secondary mt-1">
                If pressed for a number, anchor to senior market standards for your experience tier (e.g. 12–18 LPA for Indian startups, or $25K–$40K for remote USD roles), while stating you are flexible based on equity and team culture.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Navigation */}
      <footer className="max-w-4xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
        <Link href="/prep/reading/technical-qa">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Prev: Technical Q&amp;A
          </Button>
        </Link>
        <Link href="/prep/reading/coding-patterns">
          <Button variant="primary" size="sm">
            Next: Coding Patterns Cheatsheet <ArrowLeft className="w-4 h-4 ml-1.5 rotate-180" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
