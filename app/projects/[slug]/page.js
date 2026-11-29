import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { TrackedLink } from "../../../components/tracked-link";
import { SiteNav } from "../../../components/site-nav";
import { SiteFooter } from "../../../components/site-footer";
import {
  ScreenshotGallery,
  PlayStoreBadge,
  AppStoreBadge,
} from "../../../components/project-card";
import { Button } from "../../../components/ui/button";
import { Badge } from "../../../components/ui/badge";
import { Card } from "../../../components/ui/card";
import { getProjectBySlug, caseStudies, projects } from "../../../lib/site-data";
import { siteUrl } from "../../../lib/site-config";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const study = caseStudies[slug];

  if (!project) return {};

  const title = study
    ? `${study.title} Case Study | Amit Kumar`
    : `${project.title} | Amit Kumar`;
  return {
    title,
    description: study?.subtitle || project.description,
    keywords: project.seoKeywords,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title,
      description: study?.subtitle || project.description,
      url: `${siteUrl}/projects/${slug}`,
      type: study ? "article" : "website",
      images: [{ url: project.graphicImage, alt: project.title }],
    },
  };
}

function CaseStudyContent({ study }) {
  return (
    <div className="max-w-4xl mx-auto space-y-24 mt-20">
      {/* Overview Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-border">
        <div className="col-span-2">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
            The Problem
          </h2>
          <p className="text-xl leading-relaxed text-secondary">{study.problem}</p>
        </div>
        <div>
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
            My Role
          </h2>
          <ul className="space-y-3">
            {study.role.map((item) => (
              <li key={item} className="flex gap-3 text-secondary text-sm">
                <span className="text-accent mt-0.5">▹</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Architecture & Approach */}
      <section>
        <h2 className="text-3xl font-bold tracking-tight mb-8 text-primary">
          Architecture & Approach
        </h2>
        <Card className="p-8 bg-surface/50 border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-primary">
                <span className="w-8 h-px bg-border"></span> System Architecture
              </h3>
              <ul className="space-y-4">
                {study.architecture?.map((item) => (
                  <li key={item} className="flex gap-3 text-secondary text-sm leading-relaxed">
                    <span className="text-accent mt-0.5">▪</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            {study.firebaseDetails && study.firebaseDetails.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-primary">
                  <span className="w-8 h-px bg-border"></span> Real-time Sync Details
                </h3>
                <ul className="space-y-4">
                  {study.firebaseDetails.map((item) => (
                    <li key={item} className="flex gap-3 text-secondary text-sm leading-relaxed">
                      <span className="text-accent mt-0.5">▪</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </section>

      {/* Challenges Grid */}
      <section>
        <h2 className="text-3xl font-bold tracking-tight mb-8 text-primary">
          Technical Challenges & Solutions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {study.challenges.map((challenge, i) => (
            <Card
              key={challenge.title}
              className="p-8 hover-lift border-border bg-surface flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-3 text-primary">{challenge.title}</h3>
                <p className="text-secondary text-sm leading-relaxed">{challenge.detail}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Outcomes */}
      <section className="bg-surface/60 rounded-3xl border border-border p-8 md:p-12">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-8 text-primary">
            Outcome & Results
          </h2>
          <div className="flex flex-col items-center gap-8">
            <ul className="space-y-4 text-left max-w-xl mx-auto">
              {study.outcome.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-primary">
                  <span className="text-accent text-xl leading-none">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-8 border-t border-border w-full max-w-xl mx-auto">
              <p className="text-xs font-mono uppercase tracking-widest text-secondary mb-4">
                Verified Tech Stack
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {study.techStack.split(", ").map((tech) => (
                  <Badge key={tech} variant="outline" className="border-border text-secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const study = caseStudies[slug];

  if (!project) notFound();

  const isPlayStore = project.live?.includes("play.google.com");
  const screenshots = study?.screenshots || project.screenshots || [];
  const liveUrl = study?.live || project.live;

  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30">
      <SiteNav activePath={`/projects/${slug}`} />

      {/* Hero Section */}
      <header className="pt-36 pb-16 px-6 max-w-5xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <Badge variant="outline" className="px-4 py-1.5 border-border bg-surface/50 text-accent">
            {study ? "Engineering Case Study" : project.type}
          </Badge>
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-primary max-w-4xl mx-auto leading-tight">
          {study?.title || project.title}
        </h1>
        <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          {study?.subtitle || project.description}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {isPlayStore && liveUrl ? (
            <PlayStoreBadge href={liveUrl} projectTitle={project.title} />
          ) : liveUrl ? (
            <TrackedLink
              href={liveUrl}
              eventName="project_link_click"
              eventLabel={project.title}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="primary" size="lg">
                View Live App <ArrowUpRight className="w-5 h-5 ml-1" />
              </Button>
            </TrackedLink>
          ) : null}

          {project.appStore && (
            <AppStoreBadge href={project.appStore} projectTitle={project.title} />
          )}

          {project.url && (
            <TrackedLink
              href={project.url}
              eventName="project_link_click"
              eventLabel={project.title}
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="secondary" size="lg">
                <FiGithub className="w-5 h-5 mr-2" /> View Code
              </Button>
            </TrackedLink>
          )}

          <Link href="/#projects">
            <Button variant="ghost" size="lg">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Projects
            </Button>
          </Link>
        </div>
      </header>

      {/* Visuals / Hero Mockup */}
      <main className="px-6 max-w-7xl mx-auto pb-32">
        <div className="relative w-full rounded-[2.5rem] overflow-hidden border border-border shadow-hero mb-16 bg-surface/40 flex justify-center py-16 px-4">
          <div className="absolute inset-0 bg-accent/5 blur-[100px] pointer-events-none" />
          {screenshots.length ? (
            <ScreenshotGallery screenshots={screenshots} title={project.title} />
          ) : (
            <div className="relative w-full max-w-2xl aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl">
              <Image
                src={project.graphicImage}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}
        </div>

        {/* Dynamic Case Study Content */}
        {study ? (
          <CaseStudyContent study={study} />
        ) : (
          <div className="max-w-3xl mx-auto text-center mt-12">
            <h2 className="text-2xl font-bold mb-6 text-primary">{project.impact}</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {project.techStack.split(", ").map((tech) => (
                <Badge key={tech} variant="outline" className="border-border text-secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
