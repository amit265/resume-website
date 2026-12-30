export const AGENTS_SCALING_TOPICS = [
  {
    id: "how-ai-agents-work",
    threadOrder: 10,
    phase: "Phase 3: AI Agents & Patterns",
    phaseKey: "agents",
    title: "How AI Agents Work",
    articleTitle: "What Makes an AI Agent Different From ChatGPT?",
    difficulty: "Beginner",
    readTime: "8 min",
    tagline: "A chatbot answers once. An agent thinks, uses tools, checks the result, and loops until the goal is done.",
    analogy:
      "Normal ChatGPT is like texting a smart friend who has no hands — they can give you advice on how to cook pasta. An AI agent is like a friend in your kitchen with hands: they check the fridge, boil water, taste the sauce, realize it needs salt, add salt, and only tell you 'Dinner is ready!'",
    simpleSummary:
      "An AI Agent is simply an LLM wrapped inside a **while-loop** with access to **Tools**, **Memory**, and a **Goal**. Instead of returning text immediately, it decides whether to reply OR call a tool, observes the tool's real-world output, updates its plan, and repeats until the task is complete (or hits a safety step limit).",
    diagram: `Goal: "Find why my API is returning 500 and draft a fix"
       │
       ▼
┌─────────────────────────────────────────────┐
│  1. THINK (LLM reasons about current state) │◄───┐
└──────────────────────┬──────────────────────┘    │
                       ▼                           │
              Need a tool? ── NO ──► Return final  │
                       │ YES          answer!      │
                       ▼                           │
┌─────────────────────────────────────────────┐    │
│  2. ACT (Run tool: read_logs / grep_code)   │    │
└──────────────────────┬──────────────────────┘    │
                       ▼                           │
┌─────────────────────────────────────────────┐    │
│  3. OBSERVE (Read real output / error)      │────┘
└─────────────────────────────────────────────┘  (loop until done or maxSteps)`,
    howItWorks: [
      {
        step: "1. Workflow vs True Agent",
        detail:
          "In a **workflow**, your code dictates the exact steps (`Step A → Step B → Step C`). In an **agent**, the LLM dynamically chooses the next step and which tool to call based on what it discovers.",
      },
      {
        step: "2. The ReAct Loop (Reason + Act)",
        detail:
          "The model outputs a thought + tool call (e.g., `fetch_logs(service='auth')`). Your host code actually executes that function — the LLM never runs code directly! — and feeds the output back as the next message.",
      },
      {
        step: "3. Stopping Conditions & Guardrails",
        detail:
          "Always enforce `maxSteps` (e.g., 10 iterations), token/cost budgets, and timeouts so a confused agent never loops infinitely burning your API credits.",
      },
      {
        step: "4. Human-in-the-Loop",
        detail:
          "Read-only actions (search docs, read logs) can run automatically. High-stakes actions (refund money, delete DB rows, send emails) should pause and ask for human approval.",
      },
    ],
    example: {
      title: "The Simplest Agent Loop in JavaScript",
      scenario: "You want an AI that can check live weather and calculate outfit advice.",
      walkthrough:
        "Notice how small the core engine really is — just a `for` loop with a max step limit calling the LLM and running requested tool functions.",
      code: `async function runAgent(userGoal, maxSteps = 6) {
  const messages = [{ role: "user", content: userGoal }];

  for (let step = 0; step < maxSteps; step++) {
    const res = await llm.chat({ messages, tools: toolSchemas });
    if (!res.toolCalls || res.toolCalls.length === 0) {
      return res.content; // Agent decided it's done!
    }
    for (const call of res.toolCalls) {
      const result = await executeTool(call.name, call.args);
      messages.push({ role: "tool", tool_call_id: call.id, content: JSON.stringify(result) });
    }
  }
  throw new Error("Agent stopped: reached maxSteps safety limit.");
}`,
    },
    keyConcepts: [
      { term: "ReAct", meaning: "Reason + Act: alternating thinking with real tool calls and observing results." },
      { term: "Tool Calling", meaning: "The LLM outputting structured JSON saying 'please run function X with args Y'." },
      { term: "Deterministic Host", meaning: "Your regular code that executes tools, validates args, enforces permissions, and limits loops." },
      { term: "Agency Spectrum", meaning: "Start with simple prompt/workflow first; add autonomous agent loops only where flexibility is actually needed." },
    ],
    commonMistakes: [
      "Using an autonomous agent for a fixed 3-step task where a reliable workflow is faster, cheaper, and safer.",
      "Forgetting `maxSteps` or cost caps — infinite retry loops can drain an API bill overnight.",
    ],
    interviewTakeaway:
      "An agent is not magic — it's an LLM in a bounded loop with tools, observation feedback, and guardrails. Always prefer deterministic workflows over autonomous agents unless the path genuinely cannot be hardcoded.",
  },
  {
    id: "ai-agents-memory-state",
    threadOrder: 4,
    phase: "Phase 3: AI Agents & Patterns",
    phaseKey: "agents",
    title: "How AI Agents Work: Memory & State",
    articleTitle: "AI Agents: State, Memory, Consistency - A Deep Dive",
    difficulty: "Intermediate",
    readTime: "9 min",
    tagline: "LLMs have amnesia between calls. Memory and state give agents continuity, reliability, and crash recovery.",
    analogy:
      "Think of a doctor seeing a patient. **Short-term memory** is what they said 2 minutes ago in the exam room. **Long-term memory** is the patient's medical chart from past years. **State / Checkpointing** is writing down 'ordered blood test, waiting for results' so if the doctor goes home and comes back tomorrow, they pick up at the exact same step.",
    simpleSummary:
      "An agent needs three distinct layers to feel reliable in production: (1) **Working Memory** (current context window), (2) **Long-Term Memory** (facts, preferences, and past episodes saved in a DB/vector store), and (3) **Durable Execution State** (snapshots/checkpoints saved after every step so long tasks survive server crashes or human-approval pauses).",
    diagram: `┌──────────────────────────────────────────────────────────────┐
│  1. Short-Term / Working Memory (Inside Context Window)      │
│     • Recent messages, active plan, last tool outputs        │
├──────────────────────────────────────────────────────────────┤
│  2. Long-Term Memory (External DB / Vector Store)            │
│     • Semantic: facts & user preferences ("prefers TS")      │
│     • Episodic: summaries of past tasks & what worked        │
│     • Procedural: learned rules / playbooks / system prompts │
├──────────────────────────────────────────────────────────────┤
│  3. Durable State / Checkpoints (Postgres / Redis)           │
│     • Step counter, completed tool IDs (idempotency keys),   │
│       pending approvals → survives restarts & retries!       │
└──────────────────────────────────────────────────────────────┘`,
    howItWorks: [
      {
        step: "1. Separate State from Chat History",
        detail:
          "Chat history is messy text. **State** is structured JSON (`{ ticketId, step: 'awaiting_approval', amount: 499 }`) stored cleanly in Postgres so your app can inspect, resume, and audit it.",
      },
      {
        step: "2. Three Types of Long-Term Memory",
        detail:
          "**Semantic** (facts like 'User lives in Bengaluru'), **Episodic** (past experiences like 'Last time deploy failed due to missing env var'), and **Procedural** (rules/instructions for how to perform tasks).",
      },
      {
        step: "3. Checkpointing for Crash Recovery",
        detail:
          "If Step 4 of a 7-step agent fails because an API timed out, don't restart from Step 1 (which might charge a customer twice!). Reload the saved checkpoint from Step 3 and resume cleanly.",
      },
      {
        step: "4. Memory Hygiene (Pruning & Updates)",
        detail:
          "If a user says 'I moved from Delhi to Mumbai', update or overwrite the old fact instead of storing both — stale contradictory memories confuse the agent.",
      },
    ],
    example: {
      title: "Idempotent Refund Agent",
      scenario: "An agent issues a refund, then tries to send a confirmation email — and the server restarts mid-way.",
      walkthrough:
        "Because every side-effecting tool uses an `idempotencyKey` and state is checkpointed to Postgres after each step, the resumed agent sees `refundIssued: true` and skips straight to sending the email — zero double refunds!",
      code: `// Durable checkpoint state saved after every agent step
const agentState = {
  runId: "run_9281",
  userId: "u_104",
  step: "send_confirmation",
  refundIssued: true,          // Already completed — DO NOT repeat!
  idempotencyKey: "refund_order_4821",
  updatedAt: "2026-12-30T09:00:00Z",
};`,
    },
    keyConcepts: [
      { term: "Checkpointing", meaning: "Saving the agent's exact state after every step so it can pause, recover, or time-travel debug." },
      { term: "Idempotency Key", meaning: "A unique ID ensuring a retried action (like charging/refunding money) executes at most once." },
      { term: "Semantic vs Episodic Memory", meaning: "Semantic = timeless facts/preferences; Episodic = specific past events/outcomes." },
      { term: "Compaction", meaning: "Periodically summarizing old turns to keep working memory small and accurate." },
    ],
    commonMistakes: [
      "Stuffing all history into one giant chat log until context rot breaks reasoning.",
      "Blindly appending every user sentence to long-term memory without deduplicating or expiring stale facts.",
      "Retrying failed agent runs without idempotency keys, causing duplicate emails, tickets, or payments.",
    ],
    interviewTakeaway:
      "Distinguish memory (what the agent remembers across conversations) from durable state (how the agent recovers mid-task without repeating side effects). Mention checkpointing + idempotency keys!",
  },
  {
    id: "agentic-design-patterns",
    threadOrder: 13,
    phase: "Phase 3: AI Agents & Patterns",
    phaseKey: "agents",
    title: "Agentic Design Patterns, Simply Explained",
    articleTitle: "9 Agentic Patterns, Simply Explained",
    difficulty: "Intermediate",
    readTime: "10 min",
    tagline: "The reusable architectural blueprints behind reliable production AI systems.",
    analogy:
      "Just like regular software engineering has MVC, Singleton, and Pub/Sub, AI engineering has its own small toolbox of battle-tested blueprints. You don't invent a crazy new agent from scratch — you snap together simple patterns like Routing, Reflection, and Evaluator-Optimizer.",
    simpleSummary:
      "Most production agentic systems rely on a handful of composable patterns. Instead of hoping one giant prompt gets everything right on the first try, these patterns split complex work into specialized, verifiable steps: routing, chaining, parallelizing, reflecting, planning, and human-in-the-loop checkpoints.",
    diagram: `1. Prompt Chaining:    [Draft] ──► [Translate] ──► [Polish]
2. Routing:            [Input] ──► [Classifier] ──► Billing / Tech / Sales
3. Parallelization:    [Input] ──┬► [Fact Check] ──┐
                                 ├► [Tone Check] ──┼► [Combine]
                                 └► [Safety]     ──┘
4. Reflection Loop:    [Generate] ──► [Critique] ──(bad)──► [Revise]
5. Orchestrator:       [Planner] ──► [Worker 1, 2, 3] ──► [Synthesizer]
6. Tool Use / ReAct:   [Think] ◄──► [Call Tool] ◄──► [Observe]`,
    howItWorks: [
      {
        step: "1. Prompt Chaining (Step-by-step assembly line)",
        detail: "Break a big task into sequential calls where output of step 1 feeds step 2 — with simple code checks (gates) in between. Example: Outline → Write sections → Proofread.",
      },
      {
        step: "2. Routing (Smart traffic cop)",
        detail: "A fast, cheap classifier sends each query to the right specialized prompt, toolset, or model (e.g., billing refund vs technical bug vs general FAQ).",
      },
      {
        step: "3. Parallelization (Fan-out / Fan-in)",
        detail: "Run independent LLM checks simultaneously (e.g., check grammar, safety, and policy compliance at the same time) to slash latency — or run 3 votes and pick the majority.",
      },
      {
        step: "4. Reflection / Evaluator-Optimizer (Self-critique)",
        detail: "One LLM generates a draft, a second critic pass spots flaws against a rubric, and the generator fixes them. Repeat 1–3 times. Huge quality jump for code and writing!",
      },
      {
        step: "5. Orchestrator-Workers (Dynamic planner)",
        detail: "A central LLM breaks an unpredictable request into subtasks, delegates each subtask to a focused worker, and merges their results into the final deliverable.",
      },
      {
        step: "6. Guardrails & Human-in-the-Loop",
        detail: "Input/output filters block prompt injections or PII leaks, and risky actions pause for a human click before executing.",
      },
    ],
    example: {
      title: "Evaluator-Optimizer for Clean Code Generation",
      scenario: "You want an AI to write production SQL or TypeScript without subtle bugs.",
      walkthrough:
        "Instead of shipping the first draft, run a 2-step loop: Generator writes code → Verifier runs the compiler/linter + checks edge cases → Generator fixes any error until checks pass (max 3 retries).",
      code: `async function generateWithReflection(spec, maxTries = 3) {
  let code = await generatorLLM(\`Write TypeScript for: \${spec}\`);
  for (let i = 0; i < maxTries; i++) {
    const review = await reviewerLLM(\`Check for bugs/edge cases. Reply OK or list issues:\\n\${code}\`);
    if (review.startsWith("OK")) return code;
    code = await generatorLLM(\`Fix these issues:\\n\${review}\\n\\nCode:\\n\${code}\`);
  }
  return code;
}`,
    },
    keyConcepts: [
      { term: "Prompt Chaining", meaning: "Fixed sequence of focused LLM calls with validation checks between steps." },
      { term: "Reflection", meaning: "Letting a model critique and revise its own output before returning it to the user." },
      { term: "Fan-Out / Fan-In", meaning: "Running multiple LLM calls in parallel and aggregating the results." },
      { term: "Simplicity First", meaning: "Always pick the simplest pattern that solves the problem (chain < router < orchestrator < full autonomous loop)." },
    ],
    commonMistakes: [
      "Jumping straight to a complex multi-agent framework when a 3-step prompt chain works better and costs 10x less.",
      "Running reflection loops without a clear rubric or max retry cap.",
    ],
    interviewTakeaway:
      "Engineers love hearing the progression: start with a single prompt → add Prompt Chaining / Routing → add Parallelization or Reflection → only use dynamic Orchestrator/Autonomous loops when the steps genuinely vary per input.",
  },
  {
    id: "multi-agent-architectures",
    threadOrder: 11,
    phase: "Phase 3: AI Agents & Patterns",
    phaseKey: "agents",
    title: "Multi-Agent Architectures, Simply Explained",
    articleTitle: "Multi-Agent Architectures, Clearly Explained",
    difficulty: "Intermediate",
    readTime: "9 min",
    tagline: "When one agent gets overloaded with too many tools and instructions, split the job across a small focused team.",
    analogy:
      "A single restaurant worker who takes orders, cooks, washes dishes, AND balances the books makes tons of mistakes. A small team (Host + Chef + Cashier) with clear roles works faster and cleaner. Just don't hire 20 managers who spend all day talking to each other instead of serving food!",
    simpleSummary:
      "Multi-agent systems divide work among specialized agents, each with its own focused prompt, tools, and clean context window. The main benefit isn't magic intelligence — it's **context isolation** (keeping each agent's workspace clutter-free) and **clear separation of responsibilities**.",
    diagram: `A. Supervisor (Hub-and-Spoke)      B. Handoff / Swarm (Peer)
        [Supervisor]                 [Triage] ─► [Billing] ─► [Refund]
       /     |      \\
  [Research][Coder][Reviewer]        C. Hierarchical (Org Chart)
                                            [Director]
                                           /          \\
                                    [Research Lead]  [Eng Lead]
                                      /        \\        /     \\
                                   [Web]      [DB]  [Code]  [Test]`,
    howItWorks: [
      {
        step: "1. Supervisor Pattern (Most Common)",
        detail:
          "One coordinator agent receives the user request, delegates subtasks to specialists (e.g., Search Agent, SQL Agent, Writer Agent), checks their outputs, and returns the final answer.",
      },
      {
        step: "2. Handoff / Triage Pattern",
        detail:
          "A lightweight frontline agent figures out what the user needs and transfers control completely to the specialist (e.g., Support Triage → Billing Agent). Great for customer service!",
      },
      {
        step: "3. Hierarchical Pattern (Tree)",
        detail:
          "Used for very large workflows: a top-level planner manages team-lead agents, who manage leaf worker agents. Harder to debug, so only use when flat Supervisor gets crowded.",
      },
      {
        step: "4. Parallel Research + Synthesizer",
        detail:
          "Spawn 3 specialist agents at once (e.g., Market, Competitors, Financials) in separate context windows; a final synthesizer merges their crisp summaries.",
      },
    ],
    example: {
      title: "When to Split 1 Agent into 3",
      scenario: "Your single 'Company Assistant' has 45 tools across Jira, GitHub, Slack, Stripe, and Postgres — and constantly picks the wrong tool.",
      walkthrough:
        "Split into a **Router/Supervisor** with 3 lean specialists: `CodeAgent` (GitHub/Jira tools), `BillingAgent` (Stripe tools), and `AnalyticsAgent` (read-only Postgres tool). Each agent sees only ~5 tools and a tight system prompt — accuracy jumps immediately.",
      code: `// Clean Supervisor delegation (concept)
const specialists = {
  code: codeAgent,         // Only GitHub + Jira tools
  billing: billingAgent,   // Only Stripe tools
  analytics: sqlAgent,     // Only read-only SQL tool
};

async function supervisor(userRequest) {
  const plan = await plannerLLM(userRequest, Object.keys(specialists));
  const results = await Promise.all(
    plan.tasks.map(t => specialists[t.agent].run(t.instruction))
  );
  return await synthesizerLLM(userRequest, results);
}`,
    },
    keyConcepts: [
      { term: "Context Isolation", meaning: "Each sub-agent works in its own clean window so messy search logs don't pollute the main agent." },
      { term: "Supervisor", meaning: "Central coordinator that delegates tasks to specialists and aggregates answers." },
      { term: "Handoff", meaning: "Passing full conversation control from one specialist agent to another." },
      { term: "Coordination Tax", meaning: "Every extra agent adds latency, token cost, and more places for info to get lost in translation." },
    ],
    commonMistakes: [
      "Building 6 agents for a job 1 well-prompted agent can do — extra agents multiply latency and bugs.",
      "Allowing agents to chat freely in an unstructured group chat without turn limits (they often flatter each other in circles!).",
    ],
    interviewTakeaway:
      "Only go multi-agent for concrete reasons: too many tools (>10–15), context pollution from noisy subtasks, distinct security/permission boundaries, or parallel execution speedups.",
  },
  {
    id: "design-your-own-ai-agent",
    threadOrder: 12,
    phase: "Phase 3: AI Agents & Patterns",
    phaseKey: "agents",
    title: "How to Design Your Own AI Agent",
    articleTitle: "I struggled with AI agents until I built an incident response agent",
    difficulty: "Intermediate",
    readTime: "10 min",
    tagline: "A practical blueprint using a real Incident Response Agent — from alert trigger to safe, verified root-cause report.",
    analogy:
      "Think of an on-call SRE woken up at 3 AM by a PagerDuty alert. They don't randomly restart servers! First they check alerts, pull error logs, inspect recent deploys, check dashboards, form a hypothesis, verify it, and ONLY THEN ask permission before rolling back a bad release.",
    simpleSummary:
      "Designing a great AI agent is 20% prompts and 80% solid software engineering: pick one real workflow, give the agent read-only investigation tools first, structure every step cleanly, add guardrails/approvals around dangerous actions, and log every trace so you can debug failures.",
    diagram: `Alert: "Checkout API 5xx spike > 5%"
       │
       ▼
[1. Trigger & Context] ─► Attach alert payload, service name, time window
       │
       ▼
[2. Investigate (Read-Only Tools, Parallel)]
   • fetch_logs(service="checkout", level="ERROR")
   • get_recent_deploys(repo="checkout-api")
   • query_metrics(metric="db_cpu_usage")
       │
       ▼
[3. Diagnose & Verify] ─► Correlate: "Deploy #412 at 02:54 added unindexed query"
       │
       ▼
[4. Report + Propose]  ─► Post crisp Slack summary + Rollback button
       │
       ▼
[5. Human Approval] ───► On-call clicks [Approve Rollback] ──► Execute safely!`,
    howItWorks: [
      {
        step: "1. Start Narrow & Read-Only",
        detail:
          "Never start by giving a v1 agent write access to production! Build the investigation & draft-report agent first. Once its accuracy hits >90% on real past incidents, gradually add gated actions.",
      },
      {
        step: "2. Design Minimal, High-Signal Tools",
        detail:
          "Instead of dumping 50,000 raw log lines into the LLM, write a tool `get_top_error_signatures()` that groups duplicate errors and returns the top 10 with counts and sample stack traces.",
      },
      {
        step: "3. Force Evidence-Based Output",
        detail:
          "Require every hypothesis to cite concrete evidence (log timestamp, commit SHA, metric spike) plus a confidence level so humans can verify it in 10 seconds.",
      },
      {
        step: "4. Observability & Tracing",
        detail:
          "Log every LLM call, prompt version, tool input/output, latency, and token cost as a trace tree. Without tracing, debugging a bad agent decision is pure guesswork.",
      },
      {
        step: "5. Replay Past Incidents as Evals",
        detail:
          "Save 20 real historical incidents and their actual root causes. Every time you improve your agent, replay all 20 to verify root-cause accuracy went UP.",
      },
    ],
    example: {
      title: "Structured Output Schema for the Incident Agent",
      scenario: "Instead of a wall of chat text at 3 AM, the on-call engineer gets a scannable Slack card.",
      walkthrough:
        "Using strict JSON schema outputs forces the agent to stay factual, cite evidence, and separate 'what happened' from 'proposed action'.",
      code: `{
  "service": "checkout-api",
  "severity": "SEV-2",
  "likelyRootCause": "Commit a8f21d introduced an N+1 query in /v2/cart.",
  "evidence": [
    "5xx rate jumped from 0.2% to 7.4% at 02:55 UTC (1 min after deploy #412)",
    "DB CPU spiked to 98% with 1,400 slow queries/sec on orders table"
  ],
  "confidence": "high",
  "proposedAction": {
    "type": "rollback_deploy",
    "target": "checkout-api#411",
    "requiresHumanApproval": true
  }
}`,
    },
    keyConcepts: [
      { term: "Read-Only First", meaning: "Ship diagnostic/copilot agents before granting write/execute permissions." },
      { term: "High-Signal Tools", meaning: "Pre-filter and summarize data inside the tool so you don't drown the LLM in raw logs." },
      { term: "Tracing", meaning: "Recording every step, tool call, token count, and latency of an agent run." },
      { term: "Blast Radius", meaning: "Limiting what can go wrong if the agent makes a mistake (permissions, approvals, rate limits)." },
    ],
    commonMistakes: [
      "Giving a v1 agent unrestricted shell or write access to production.",
      "Returning raw megabytes of logs from tools instead of summarizing/paginating them.",
      "Skipping tracing — if you can't see *why* the agent picked a wrong tool, you can't fix it.",
    ],
    interviewTakeaway:
      "If asked 'Design an AI agent for X', structure your answer in 5 clean boxes: (1) Trigger & Goal, (2) High-signal Tools (read-only first), (3) State & Memory, (4) Guardrails & Human-in-the-loop, (5) Tracing & Evals on historical cases.",
  },
  {
    id: "scale-ai-app-to-1m-users",
    threadOrder: 14,
    phase: "Phase 4: Production Scaling",
    phaseKey: "scaling",
    title: "How to Scale an AI App to 1M Users",
    articleTitle: "How to Scale an “AI App” to 1 Million Users in Production",
    difficulty: "Advanced",
    readTime: "10 min",
    tagline: "When traffic explodes, bottlenecks shift from 'is the answer good?' to latency, GPU costs, rate limits, and reliability.",
    analogy:
      "Cooking a great meal for 2 friends at home (prototype) is easy. Serving 100,000 dinners a night (1M users) means you need prepped ingredients (caching), fast assembly stations (small models), backup suppliers (multi-provider failover), and a ticket queue (async workers) so the kitchen never collapses.",
    simpleSummary:
      "Scaling an AI app isn't just scaling web servers — LLM calls are slow (1–15s), expensive, and rate-limited by providers. To handle 1M users smoothly, you combine streaming UX, multi-layer caching, model routing, async queues, provider failover, and strict cost/token rate limiting.",
    diagram: `1M Users ─► [CDN / Edge + Rate Limiter (per-user token budget)]
                    │
                    ▼
          [API Gateway + SSE Streaming] (fast time-to-first-token!)
                    │
          ┌─────────┴──────────────────────────┐
          ▼                                    ▼
  [L1 Exact Cache (Redis)]            [Async Job Queue (Kafka/BullMQ)]
  [L2 Semantic Cache (Vector)]        (heavy PDFs, batch summaries, agents)
          │ (cache miss)
          ▼
  [Smart Model Router]
    • Simple (80%) ──► Fast/Cheap SLM (e.g., 8B / Flash / Haiku)
    • Hard   (20%) ──► Frontier LLM
          │
          ▼
  [Multi-Provider Failover & Load Balancer]
    Groq ──(429/5xx)──► OpenAI / Gemini / Self-hosted vLLM`,
    howItWorks: [
      {
        step: "1. Stream Everything (UX Speed)",
        detail:
          "Waiting 8 seconds for a blank screen feels broken. Streaming tokens via SSE (Server-Sent Events) cuts perceived latency to ~300ms **TTFT** (Time To First Token).",
      },
      {
        step: "2. Three Layers of Caching",
        detail:
          "**Exact Cache** (Redis: identical prompt → instant free reply), **Semantic Cache** (vector match for 'same question phrased differently'), and **Prompt/KV Prefix Caching** (keep system prompts static so providers discount repeated input tokens by up to 90%).",
      },
      {
        step: "3. Model Routing + Tiered Quotas",
        detail:
          "Route simple greetings, classifications, and lookups to dirt-cheap fast models; save expensive frontier models for complex reasoning. Enforce per-user **token budgets** (not just requests/sec — one giant prompt can cost 100x a normal one!).",
      },
      {
        step: "4. Async Queues for Heavy Jobs",
        detail:
          "Long tasks (indexing PDFs, deep research agents, batch evals) should return `202 Accepted` immediately, run on background workers with retries + dead-letter queues, and push results via WebSocket/notification.",
      },
      {
        step: "5. Multi-Provider Failover & Circuit Breakers",
        detail:
          "AI APIs DO have outages and `429 Rate Limit` spikes. Use a gateway with automatic retries (exponential backoff + jitter), circuit breakers, and fallback models across different providers.",
      },
      {
        step: "6. Cost, Latency & Quality Observability",
        detail:
          "Track cost per user, cost per feature, TTFT, p95 latency, cache hit rate, error/429 rate, and user thumbs-up/down in real time so a sudden prompt bug doesn't silently double your cloud bill.",
      },
    ],
    example: {
      title: "Back-of-the-Envelope Cost Math for 1M Users",
      scenario: "Suppose 1M MAU average 5 AI queries/day = 5M requests/day (~1,000 tokens each = 5B tokens/day).",
      walkthrough:
        "Running ALL 5B tokens on a heavy frontier model at ~$5/1M tokens costs **$25,000/day ($750K/month!)**. Adding a 25% cache hit rate + routing 80% of remaining requests to a $0.15/1M SLM cuts the bill to **~$4,200/day** — an **~83% reduction** with faster responses!",
      code: `// Resilient LLM call with timeout + fallback provider
async function callWithFallback(payload) {
  const providers = [groqFast, openaiBackup, geminiBackup];
  for (const provider of providers) {
    try {
      return await withTimeout(provider.complete(payload), 8000);
    } catch (err) {
      logWarning(\`Provider \${provider.name} failed: \${err.message}\`);
    }
  }
  throw new Error("All LLM providers unavailable");
}`,
    },
    keyConcepts: [
      { term: "TTFT", meaning: "Time To First Token — the #1 perceived speed metric for streaming AI apps." },
      { term: "Semantic Cache", meaning: "Caching responses by meaning similarity so slightly reworded popular questions skip the LLM entirely." },
      { term: "Token-Based Rate Limiting", meaning: "Limiting users by tokens/min & $/day instead of raw request count." },
      { term: "Graceful Degradation", meaning: "Falling back to a smaller model or cached result instead of showing a 500 error during outages." },
      { term: "vLLM / Batching", meaning: "If self-hosting open models, continuous batching (vLLM) maximizes GPU throughput." },
    ],
    commonMistakes: [
      "Using request-count rate limiting (`10 req/min`) without capping prompt length — one user pasting a 100K-token doc blows up cost and latency.",
      "Hardcoding a single LLM provider with zero fallback during outages or `429` storms.",
      "Doing heavy multi-step agent loops synchronously inside a normal HTTP request that times out after 30s.",
    ],
    interviewTakeaway:
      "When asked 'How do you scale an AI app to 1M users?', hit the 5 pillars: Streaming (TTFT), Caching (exact + semantic + prompt prefix), Model Routing (cost control), Async Queues + Token Rate Limits, and Multi-Provider Failover with Observability.",
  },
];
