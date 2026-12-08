import { NextResponse } from "next/server";

const KEYWORDS = [
  { term: "react native", regex: /\breact native\b/i, weight: 12 },
  { term: "expo", regex: /\bexpo\b/i, weight: 9 },
  { term: "mobile engineer", regex: /\bmobile engineer\b/i, weight: 8 },
  { term: "mobile developer", regex: /\bmobile developer\b/i, weight: 8 },
  { term: "android", regex: /\bandroid\b/i, weight: 4 },
  { term: "ios", regex: /\bios\b/i, weight: 4 },
  { term: "typescript", regex: /\btypescript\b/i, weight: 3 },
  { term: "react", regex: /\breact\b/i, weight: 2 },
];

const EXCLUDE_TITLE_REGEX =
  /\b(director|product manager|data engineer|security engineer|sales|marketing|recruiter|designer|account executive|devops|sre)\b/i;

const TITLE_BOOST_REGEX = /\b(react native|mobile|expo|android|ios|react)\b/i;

const EMAIL_REGEX = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

function scoreJob(title = "", description = "", tags = []) {
  if (EXCLUDE_TITLE_REGEX.test(title)) {
    return { score: 0, matched: [] };
  }
  const haystack = `${title} ${tags.join(" ")} ${description}`;
  let score = TITLE_BOOST_REGEX.test(title) ? 10 : 0;
  const matched = [];
  for (const { term, regex, weight } of KEYWORDS) {
    if (regex.test(haystack)) {
      score += weight;
      matched.push(term);
    }
  }
  return { score, matched };
}

function extractContactEmail(text = "") {
  const matches = text.match(EMAIL_REGEX) || [];
  const filtered = matches.filter(
    (e) =>
      !/^(noreply|no-reply|privacy|legal|security|support|abuse|dmca)@/i.test(e) &&
      !e.includes("example.com") &&
      !e.includes("sentry.io") &&
      !/\.(png|jpg|jpeg|gif|svg)$/i.test(e)
  );
  return filtered[0] || "";
}

function buildPitch(company, role) {
  return {
    subject: `React Native Engineer (240K+ users) for ${role} at ${company}`,
    body: `Hi ${company} Team,\n\nI saw your opening for ${role} and wanted to reach out directly.\n\nI'm a mobile engineer who has built and shipped 5+ production React Native apps on both the Apple App Store and Google Play (Expo, New Architecture, TypeScript, Firebase). Earlier, I independently grew a native Android portfolio to 240,000+ organic users and 54M+ events.\n\nLive apps you can test:\n- Spinny (Picker Wheel): https://apps.apple.com/us/app/spinny-random-picker-wheel/id6760378786\n- AI Icebreaker: https://play.google.com/store/apps/details?id=com.mindcraftlearning.questiongames\n- Portfolio: https://amit.coderespite.in\n\nI'm available immediately and can ship production code from day one. Would you be open to a quick 15-minute chat this week?\n\nBest regards,\nAmit Kumar\n+91 8292544765 | amit@coderespite.in`,
  };
}

export async function POST(request) {
  try {
    const { secret } = await request.json();
    const expectedSecret = process.env.EMAIL_SECRET;
    if (!expectedSecret || secret !== expectedSecret) {
      return NextResponse.json(
        { error: "Unauthorized: invalid or missing passcode." },
        { status: 401 }
      );
    }

    const [remoteOkRes, remotiveRes, arbeitnowRes, hnSearchRes] = await Promise.allSettled([
      fetch("https://remoteok.com/api", {
        headers: { "User-Agent": "ResumePrepScanner/1.0" },
        next: { revalidate: 0 },
      }),
      fetch("https://remotive.com/api/remote-jobs?category=software-dev&limit=50", {
        next: { revalidate: 0 },
      }),
      fetch("https://www.arbeitnow.com/api/job-board-api", {
        next: { revalidate: 0 },
      }),
      fetch("https://hn.algolia.com/api/v1/search_by_date?query=Ask%20HN%3A%20Who%20is%20hiring&tags=ask_hn&hitsPerPage=1", {
        next: { revalidate: 0 },
      }),
    ]);

    const rawJobs = [];

    if (hnSearchRes.status === "fulfilled" && hnSearchRes.value.ok) {
      const searchData = await hnSearchRes.value.json();
      const latestId = searchData?.hits?.[0]?.objectID;
      if (latestId) {
        try {
          const itemRes = await fetch(`https://hn.algolia.com/api/v1/items/${latestId}`, {
            next: { revalidate: 0 },
          });
          if (itemRes.ok) {
            const itemData = await itemRes.json();
            for (const c of (itemData?.children || []).slice(0, 80)) {
              const text = (c.text || "").replace(/<[^>]+>/g, " ");
              const firstLine = text.split("|")[0]?.trim() || "Startup";
              rawJobs.push({
                id: `hn-${c.id}`,
                title: text.slice(0, 90).trim(),
                company: firstLine.slice(0, 40),
                url: `https://news.ycombinator.com/item?id=${c.id}`,
                description: text,
                tags: [],
                source: "HN Who's Hiring",
                date: c.created_at || "",
              });
            }
          }
        } catch (e) {}
      }
    }

    if (remoteOkRes.status === "fulfilled" && remoteOkRes.value.ok) {
      const data = await remoteOkRes.value.json();
      if (Array.isArray(data)) {
        for (const j of data.slice(1, 60)) {
          rawJobs.push({
            id: `rok-${j.id}`,
            title: j.position || "",
            company: j.company || "Company",
            url: j.url || "",
            description: j.description || "",
            tags: Array.isArray(j.tags) ? j.tags : [],
            source: "RemoteOK",
            date: j.date || "",
          });
        }
      }
    }

    if (remotiveRes.status === "fulfilled" && remotiveRes.value.ok) {
      const data = await remotiveRes.value.json();
      for (const j of data?.jobs || []) {
        rawJobs.push({
          id: `rem-${j.id}`,
          title: j.title || "",
          company: j.company_name || "Company",
          url: j.url || "",
          description: j.description || "",
          tags: Array.isArray(j.tags) ? j.tags : [],
          source: "Remotive",
          date: j.publication_date || "",
        });
      }
    }

    if (arbeitnowRes.status === "fulfilled" && arbeitnowRes.value.ok) {
      const data = await arbeitnowRes.value.json();
      for (const j of (data?.data || []).slice(0, 50)) {
        rawJobs.push({
          id: `arb-${j.slug}`,
          title: j.title || "",
          company: j.company_name || "Company",
          url: j.url || "",
          description: j.description || "",
          tags: Array.isArray(j.tags) ? j.tags : [],
          source: "Arbeitnow",
          date: j.created_at ? new Date(j.created_at * 1000).toISOString() : "",
        });
      }
    }

    const scored = rawJobs
      .map((job) => {
        const { score, matched } = scoreJob(job.title, job.description, job.tags);
        const contactEmail = extractContactEmail(job.description);
        const pitch = buildPitch(job.company, job.title);
        return {
          id: job.id,
          title: job.title,
          company: job.company,
          url: job.url,
          source: job.source,
          date: job.date,
          score,
          matchedKeywords: matched,
          contactEmail,
          pitch,
        };
      })
      .filter((j) => j.score >= 2 && Boolean(j.contactEmail))
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);

    return NextResponse.json({
      ok: true,
      scannedCount: rawJobs.length,
      matchedCount: scored.length,
      jobs: scored,
    });
  } catch (err) {
    console.error("scan-jobs error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to scan jobs." },
      { status: 500 }
    );
  }
}
