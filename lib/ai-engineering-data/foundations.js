export const FOUNDATIONS_TOPICS = [
  {
    id: "how-llms-work",
    threadOrder: 6,
    phase: "Phase 1: Core LLM Foundations",
    phaseKey: "foundations",
    title: "How LLMs Work",
    articleTitle: "Everything You Need to Know to Understand How LLMs Like ChatGPT Actually Work",
    difficulty: "Beginner",
    readTime: "10 min",
    tagline: "Strip away the magic: an LLM is a giant next-token prediction engine built on math, patterns, and attention.",
    analogy:
      "Think of the smartest autocomplete keyboard you have ever seen. When you type 'The capital of France is', your phone guesses 'Paris' because it has seen that pattern millions of times. Now scale that keyboard up to read almost the entire public internet, give it billions of adjustable knobs (weights), and let it predict one word-piece at a time — that's an LLM.",
    simpleSummary:
      "A Large Language Model (LLM) doesn't 'look up' answers in a database or think like a human brain. It breaks your text into small chunks called tokens, converts them into numbers (vectors), uses a Transformer's attention mechanism to figure out which words relate to which, and calculates a probability score for every possible next token. Then it picks one, appends it, and repeats the loop until it hits a stop token.",
    diagram: `Your Prompt: "I love building"
       │
       ▼
[1. Tokenizer] ─────────► ["I", " love", " building"]  ──►  [40, 3021, 4823]
       │
       ▼
[2. Embeddings] ────────► Turn each token ID into a list of numbers (meaning vector)
       │
       ▼
[3. Transformer Layers] ► Self-Attention asks: "Which earlier words matter most right now?"
   (stacked 32-128x)      + Feed-Forward layers refine the guess
       │
       ▼
[4. Output Head] ───────► Scores for ~100,000 possible next tokens:
                          "apps": 42%  |  "things": 25%  |  "bridges": 9%  |  ...
       │
       ▼
[5. Sampling] ──────────► Pick "apps" (controlled by Temperature / Top-P)
       │
       └──► Loop: feed "I love building apps" back in to predict the NEXT token!`,
    howItWorks: [
      {
        step: "1. Tokenization (Text → IDs)",
        detail:
          "Models can't read raw letters well. A tokenizer (like BPE - Byte Pair Encoding) splits text into common chunks called tokens. A token is usually ~3-4 characters or ¾ of a word. For example, 'playing' might become ['play', 'ing'].",
      },
      {
        step: "2. Embeddings (IDs → Meaning Numbers)",
        detail:
          "Each token ID is converted into a long array of numbers (e.g., 4,096 numbers). Words used in similar contexts end up close together in this number space — so 'king' and 'queen' are neighbors, while 'king' and 'toaster' are far apart.",
      },
      {
        step: "3. Self-Attention (Understanding Context)",
        detail:
          "Every token creates 3 vectors: Query (what am I looking for?), Key (what do I contain?), and Value (what info do I pass along?). In 'The trophy didn't fit in the suitcase because IT was too big', attention connects 'it' strongly to 'trophy' instead of 'suitcase'.",
      },
      {
        step: "4. Next-Token Prediction & Sampling",
        detail:
          "After passing through dozens of Transformer layers, the model outputs a probability for every token in its vocabulary. Low temperature (0.0) always picks the safest, most probable token (great for code/JSON). High temperature (0.8-1.0) adds randomness (great for brainstorming).",
      },
      {
        step: "5. Pre-training vs Post-training",
        detail:
          "Pre-training teaches the model language and world knowledge by reading trillions of tokens and predicting the next word. Post-training (SFT + RLHF/DPO) turns that raw autocomplete engine into a helpful, polite assistant that actually follows instructions.",
      },
    ],
    example: {
      title: "Why Temperature Matters in Your App",
      scenario: "You are building a React Native quiz app that asks Groq/OpenAI for JSON output vs a creative writing assistant.",
      walkthrough:
        "If you call the LLM with `temperature: 0.9` for structured JSON, it might occasionally invent an extra key or add chatty intro text. Setting `temperature: 0.0` (or using structured outputs) forces deterministic, reliable predictions.",
      code: `// Quiz JSON generator -> deterministic & reliable
await llm.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  temperature: 0.0, // Always pick the highest-probability next token
  response_format: { type: "json_object" },
  messages: [
    { role: "system", content: "Return valid JSON: { question, options, answerIndex }" },
    { role: "user", content: "Create 1 easy JavaScript closure question." }
  ]
});

// Creative story brainstorm -> varied & imaginative
await llm.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  temperature: 0.85, // Allow lower-probability, surprising word choices
  messages: [{ role: "user", content: "Give me 3 quirky app name ideas." }]
});`,
    },
    keyConcepts: [
      { term: "Token", meaning: "A chunk of text (~4 chars in English). Both pricing and context limits are measured in tokens." },
      { term: "Context Window", meaning: "The maximum number of tokens the model can 'see' at once (prompt + conversation history + output)." },
      { term: "Hallucination", meaning: "When the model predicts a plausible-sounding next token that is factually wrong because it optimizes for fluency, not truth." },
      { term: "KV Cache", meaning: "A speed optimization that caches past Keys & Values so the model doesn't recompute the entire prompt for every new word." },
      { term: "Temperature", meaning: "Controls how creative/random vs predictable the next-token choice is." },
    ],
    commonMistakes: [
      "Thinking LLMs store facts like a SQL table — they store compressed statistical patterns, which is why exact rare facts get fuzzy.",
      "Expecting an LLM to do exact multi-digit math mentally — it predicts digits instead of running a calculator (use tool calling for math!).",
      "Forgetting that LLMs are stateless — every chat turn resends the previous messages inside the context window.",
    ],
    interviewTakeaway:
      "Explain LLMs as a two-part story: next-token prediction with self-attention builds the raw brain (pre-training), and instruction tuning + RLHF aligns it into a helpful assistant (post-training). Everything else (hallucinations, temperature, context limits, KV cache) follows naturally from that loop.",
  },
  {
    id: "how-fine-tuning-works",
    threadOrder: 8,
    phase: "Phase 1: Core LLM Foundations",
    phaseKey: "foundations",
    title: "How Fine-Tuning Works",
    articleTitle: "Fine Tuning: A Deep Dive",
    difficulty: "Intermediate",
    readTime: "9 min",
    tagline: "Teach a general-purpose model a specific style, format, or domain skill without retraining from scratch.",
    analogy:
      "Pre-training is like sending someone through 16 years of general school so they can read, write, and reason about almost anything. Fine-tuning is like giving that graduate a 6-month medical residency or company onboarding — they already know English, now you teach them your exact tone, format, and specialized habits.",
    simpleSummary:
      "Fine-tuning takes an already-trained base model and updates its weights using a smaller, curated dataset of examples (input → ideal output). It is best for teaching consistent behavior, tone, strict output formats, or domain-specific jargon — NOT for feeding constantly changing facts (use RAG for that).",
    diagram: `Base / Pre-trained Model  (knows general language & world)
           │
           ▼
Curated Training Pairs:
  { input: "User ticket...", output: "Strict JSON classification + brand tone" }
  (typically 500 – 50,000 high-quality examples)
           │
           ▼
   ┌───────┴─────────────────────────┐
   │  Full Fine-Tuning               │  LoRA / QLoRA (Most popular!)
   │  Updates ALL billions of        │  Freezes base weights, trains tiny
   │  weights (huge GPU cost)        │  adapter matrices (10x-100x cheaper)
   └───────┬─────────────────────────┘
           ▼
Fine-Tuned Model (smaller prompts needed, faster & consistent output)`,
    howItWorks: [
      {
        step: "1. Decide: Prompting vs RAG vs Fine-Tuning",
        detail:
          "Start with good prompting. If the model needs new/private/fresh facts, use RAG. Only reach for fine-tuning when you need a specific style/behavior, lower latency/prompt cost, or higher accuracy on a narrow repeatable task.",
      },
      {
        step: "2. Prepare Clean Training Data (Most Important Step)",
        detail:
          "Garbage in, garbage out. Format hundreds or thousands of clean (prompt, ideal completion) pairs in JSONL. Often 500 hand-verified examples beat 50,000 noisy scraped examples.",
      },
      {
        step: "3. Choose a Method: Full vs LoRA vs QLoRA",
        detail:
          "Full fine-tuning modifies every weight in the model — expensive and risky (can cause catastrophic forgetting). LoRA (Low-Rank Adaptation) freezes the original model and trains tiny add-on matrices. QLoRA does LoRA on a quantized (4-bit) model so you can even fine-tune on a single GPU.",
      },
      {
        step: "4. Train & Evaluate Against a Baseline",
        detail:
          "Split data into train and validation sets. Watch for overfitting (memorizing training examples instead of generalizing). Always compare the fine-tuned model against your well-prompted base model using automated evals.",
      },
    ],
    example: {
      title: "Support Ticket Router with LoRA",
      scenario: "Your company processes 100,000 support tickets a day and needs strict JSON routing into 18 internal teams with exact urgency rules.",
      walkthrough:
        "With prompting alone, you have to stuff a 1,500-token rulebook into every API call on an expensive model. By fine-tuning a small 8B model with 2,000 historical labeled tickets using LoRA, you cut the prompt down to 50 tokens, slash latency by 5x, and reduce API costs by ~80%.",
      code: `// Example JSONL training line (one per example)
{"messages": [
  {"role": "system", "content": "Classify support ticket into JSON."},
  {"role": "user", "content": "My UPI payment succeeded but Pro plan didn't unlock after 20 mins."},
  {"role": "assistant", "content": "{\\"team\\": \\"billing_payments\\", \\"priority\\": \\"high\\", \\"needs_refund_check\\": true}"}
]}`,
    },
    keyConcepts: [
      { term: "SFT (Supervised Fine-Tuning)", meaning: "Training the model on explicit input → ideal output examples." },
      { term: "LoRA", meaning: "Low-Rank Adaptation: trains tiny adapter layers while keeping the main model frozen." },
      { term: "QLoRA", meaning: "LoRA combined with 4-bit quantization so large models fit on cheap consumer GPUs." },
      { term: "Catastrophic Forgetting", meaning: "When aggressive fine-tuning makes the model forget general skills it used to have." },
      { term: "Overfitting", meaning: "When the model memorizes training examples and performs worse on new, unseen inputs." },
    ],
    commonMistakes: [
      "Using fine-tuning to add live/changing knowledge (like today's stock price or updated company docs) — use RAG instead.",
      "Skipping evals and assuming fine-tuning automatically improves quality.",
      "Training on thousands of messy examples instead of curating a smaller, spotless dataset.",
    ],
    interviewTakeaway:
      "Golden rule for interviews: 'RAG is for knowledge (what the model should know). Fine-tuning is for behavior/style/efficiency (how the model should act).'",
  },
  {
    id: "how-context-engineering-works",
    threadOrder: 9,
    phase: "Phase 1: Core LLM Foundations",
    phaseKey: "foundations",
    title: "How Context Engineering Works",
    articleTitle: "Context Engineering vs Prompt Engineering",
    difficulty: "Beginner",
    readTime: "8 min",
    tagline: "Prompt engineering is writing a good question. Context engineering is designing everything the model sees at runtime.",
    analogy:
      "Prompt engineering is writing a really clear sticky note for a coworker. Context engineering is preparing their entire desk before they sit down: the right handbook opened to the right page, the customer's recent history, the tools they're allowed to use, and a clean notepad — without drowning them in 500 random junk emails.",
    simpleSummary:
      "Most real-world AI failures aren't because the model is 'dumb' — they're because the model didn't have the right information (or had too much noisy information) in its context window. Context engineering is the discipline of dynamically assembling, compressing, ordering, and pruning every token sent to the LLM: system instructions, RAG docs, memory, tool definitions, and conversation history.",
    diagram: `           ┌────────────────────────────────────────────┐
           │           LLM Context Window               │
           ├────────────────────────────────────────────┤
           │ 1. System Prompt (role, rules, constraints)│
           │ 2. Relevant Memory (user preferences)      │
           │ 3. Retrieved Knowledge (RAG top-k chunks)  │
           │ 4. Available Tools / Schemas               │
           │ 5. Summarized / Recent Chat History        │
           │ 6. Current User Message + Output Format    │
           └────────────────────────────────────────────┘
           Goal: Highest SIGNAL-to-NOISE ratio per token!`,
    howItWorks: [
      {
        step: "1. Write (Save outside the window)",
        detail:
          "Don't force the chat history to hold everything forever. Save important facts, plans, or scratchpad notes to external memory/files and pull them back only when needed.",
      },
      {
        step: "2. Select (Pull only relevant info)",
        detail:
          "Use RAG, metadata filters, or tool selection to load only the 3-5 relevant docs or tools for this exact request — not all 50 API tools at once.",
      },
      {
        step: "3. Compress (Keep it lean)",
        detail:
          "Summarize older conversation turns, strip useless HTML/boilerplate from tool outputs, and trim redundant JSON fields. Smaller, cleaner context = cheaper, faster, AND smarter answers.",
      },
      {
        step: "4. Isolate (Split across contexts)",
        detail:
          "If a task has messy intermediate steps (like searching 20 web pages), let a sub-agent do it in its own context window and return only the crisp 5-line summary to the main agent.",
      },
    ],
    example: {
      title: "Fixing a Confused Coding Agent",
      scenario: "Your AI coding assistant keeps hallucinating outdated API methods in a large TypeScript repo.",
      walkthrough:
        "Bad context: Dumping 12 entire files (40,000 tokens) into the prompt. Good context engineering: Inject (1) the exact interface types, (2) only the 1 relevant function being modified, (3) 1 example of how the team writes similar endpoints, and (4) the exact TypeScript error output.",
      code: `// Assemble high-signal context dynamically instead of dumping raw logs
function buildContext({ systemRules, userProfile, ragChunks, recentMsgs, query }) {
  return [
    { role: "system", content: systemRules },
    { role: "system", content: \`User Preferences: \${JSON.stringify(userProfile)}\` },
    {
      role: "system",
      content: "Relevant Docs:\\n" + ragChunks.map((c, i) => \`[\${i + 1}] \${c.text}\`).join("\\n\\n"),
    },
    ...recentMsgs.slice(-6), // Keep only last 6 turns; summarize older ones
    { role: "user", content: query },
  ];
}`,
    },
    keyConcepts: [
      { term: "Context Rot", meaning: "The measurable drop in LLM accuracy as the context window fills up with irrelevant or noisy tokens." },
      { term: "Lost in the Middle", meaning: "LLMs pay strongest attention to the beginning and end of a prompt, and often miss facts buried in the middle." },
      { term: "Prompt Caching", meaning: "Keeping the static prefix (system prompt + tool docs) identical across calls so providers cache it and cut cost/latency up to 90%." },
      { term: "Signal-to-Noise Ratio", meaning: "The fraction of tokens in the prompt that actually help answer the current request." },
    ],
    commonMistakes: [
      "Thinking 'bigger context window = dump everything in' — more noise degrades reasoning and spikes cost.",
      "Passing raw 10KB JSON API responses to the LLM when it only needs 3 fields.",
      "Putting dynamic timestamps at the very top of the system prompt, which breaks prompt caching on every request.",
    ],
    interviewTakeaway:
      "If asked why an AI feature works in a demo but fails in production, point to context engineering: dynamic selection, compression, caching static prefixes, and preventing context rot.",
  },
  {
    id: "how-llm-evals-work",
    threadOrder: 7,
    phase: "Phase 1: Core LLM Foundations",
    phaseKey: "foundations",
    title: "How LLM Evals Work",
    articleTitle: "29 LLM Evaluation Concepts Every Engineer Needs to Know",
    difficulty: "Intermediate",
    readTime: "10 min",
    tagline: "Traditional software has unit tests. AI software has evals — the only way to know if a change helped or broke things.",
    analogy:
      "In normal coding, `add(2, 3)` MUST return `5`. In AI, there isn't one exact right wording. LLM evals are like a grading rubric for teachers: you give the AI a standardized practice exam (your golden dataset) and grade it on accuracy, tone, safety, and speed every time you tweak a prompt or swap a model.",
    simpleSummary:
      "Because LLM outputs are probabilistic and open-ended, 'vibe checking' 3 prompts before deploying is dangerous. Evals are automated test suites that score your AI system across dozens or hundreds of real test cases using three graders: deterministic code checks, LLM-as-a-Judge rubrics, and human review.",
    diagram: `Golden Test Dataset (50 – 500 real user inputs + expected criteria)
             │
             ▼
   Run your AI Pipeline (Prompt v2 / New Model / RAG tweak)
             │
             ▼
      ┌──────┴──────────────────────────┐
      │         3 Types of Graders      │
      ├─────────────────────────────────┤
      │ 1. Code Checks (JSON valid?     │
      │    contains keyword? latency?)  │
      │ 2. LLM-as-a-Judge (rubric 1-5:  │
      │    faithful? helpful? safe?)    │
      │ 3. Human Spot-Check (calibrates │
      │    the automated judges)        │
      └──────┬──────────────────────────┘
             ▼
  Scorecard Dashboard: Accuracy 84% → 91% ✅  |  Latency 1.8s → 0.9s ✅`,
    howItWorks: [
      {
        step: "1. Build a Golden Dataset",
        detail:
          "Collect real user queries — especially failures, weird edge cases, and adversarial inputs. Start small with 30-50 curated examples; you can grow it over time as bugs appear in production.",
      },
      {
        step: "2. Layer Code-Based Assertions First",
        detail:
          "Check everything you can deterministically: valid JSON schema, required keys present, no banned words, response under 200 words, correct tool called, and latency under target.",
      },
      {
        step: "3. Add LLM-as-a-Judge for Nuance",
        detail:
          "Use a strong model with a crisp rubric (binary PASS/FAIL beats vague 1-10 scores!) to check subjective traits like 'Did the answer stick ONLY to the retrieved context?' (Faithfulness / Groundedness).",
      },
      {
        step: "4. Track RAG & Agent Metrics Separately",
        detail:
          "For RAG, measure retrieval (Recall@K: did we find the right doc?) separately from generation (Faithfulness: did the LLM make stuff up?). That way you immediately know which layer broke.",
      },
    ],
    example: {
      title: "Evaluating a RAG Support Bot",
      scenario: "You switched your embedding model to save money and want to prove quality didn't drop.",
      walkthrough:
        "Run 100 saved customer questions through both old and new pipelines. Compare Retrieval Recall@5, Faithfulness (0 or 1 via LLM judge), and Answer Relevance. If Recall@5 drops from 92% to 74%, stop the deploy — the new embeddings are missing key docs.",
      code: `// Simple binary LLM-as-a-Judge check (more reliable than 1-10 scales)
const judgePrompt = \`
You are a strict QA grader.
Context: \${retrievedDocs}
Answer: \${modelAnswer}

Does the Answer contain ANY factual claim NOT supported by the Context?
Reply ONLY with JSON: { "grounded": true | false, "reason": "short explanation" }
\`;`,
    },
    keyConcepts: [
      { term: "Faithfulness / Groundedness", meaning: "Does the answer stick strictly to the provided context without hallucinating extra facts?" },
      { term: "Recall@K", meaning: "Out of all relevant docs, what % made it into the top K retrieved chunks?" },
      { term: "LLM-as-a-Judge", meaning: "Using a capable LLM with a strict rubric to grade another model's outputs automatically." },
      { term: "Offline vs Online Evals", meaning: "Offline runs on a fixed dataset before deploy. Online monitors live production traffic (thumbs up/down, retries, latency)." },
      { term: "Regression", meaning: "When changing a prompt or model fixes case A but silently breaks case B." },
    ],
    commonMistakes: [
      "Relying only on 'vibe checks' with 3 happy-path examples.",
      "Using vague 1–10 scoring rubrics — binary PASS/FAIL with clear criteria gives far more consistent judge results.",
      "Evaluating only the final text instead of checking whether the right doc was retrieved or the right tool was called.",
    ],
    interviewTakeaway:
      "Always mention separating component evals from end-to-end evals (for RAG: retrieval vs generation) and using binary pass/fail rubrics calibrated against human judgment.",
  },
  {
    id: "how-vertical-small-llm-works",
    threadOrder: 15,
    phase: "Phase 1: Core LLM Foundations",
    phaseKey: "foundations",
    title: "How Vertical Small LLMs Work",
    articleTitle: "Vertical Small LLMs: A Deep Dive",
    difficulty: "Intermediate",
    readTime: "7 min",
    tagline: "You don't need a massive 500B frontier model to do one narrow job extraordinarily well — smaller specialists often win.",
    analogy:
      "Would you hire a world-famous polymath surgeon to scan barcodes at a grocery store? It's slow, wildly expensive, and overkill. A focused specialist trained specifically for barcode scanning is instant, dirt cheap, private, and often even more accurate at that single task.",
    simpleSummary:
      "A Vertical Small LLM (SLM, typically 0.5B–8B parameters) is a compact language model specialized for one industry or workflow (like legal clauses, medical triage, SQL generation, or on-device mobile tasks). Because it doesn't waste capacity remembering everything about medieval poetry and astrophysics, it runs dramatically cheaper, faster, and even locally on phones or laptops.",
    diagram: `General Frontier LLM (e.g., 400B+ params)
  • Great at broad reasoning & open-ended chat
  • High cost ($), higher latency, cloud-only
              │
              │  Distillation + Domain Fine-Tuning
              ▼
Vertical Small LLM (e.g., 1B–7B params)
  • Trained specifically on 1 narrow domain (e.g. Medical / Code / Finance)
  • 10x–50x cheaper & faster
  • Can run locally (Edge / Mobile / On-Premise for strict privacy)`,
    howItWorks: [
      {
        step: "1. Narrow the Task Scope",
        detail:
          "Pick one clear job with repeatable inputs and outputs (e.g., extracting invoice fields, classifying user intent, generating SQL for your specific schema).",
      },
      {
        step: "2. Knowledge Distillation (Teacher → Student)",
        detail:
          "Use a large, smart frontier model (the teacher) to generate high-quality labeled examples and reasoning traces. Then fine-tune a tiny 1B–8B model (the student) on those examples.",
      },
      {
        step: "3. Quantization for Speed & Size",
        detail:
          "Compress the model weights from 16-bit floats down to 8-bit or 4-bit integers. Memory drops by 2x–4x with minimal quality loss — letting a 3B model run right inside a smartphone or cheap CPU server.",
      },
      {
        step: "4. Hybrid Routing in Production",
        detail:
          "Send 85% of easy, repetitive requests to the fast Vertical SLM. Only escalate the hardest 15% of ambiguous queries to the expensive frontier model.",
      },
    ],
    example: {
      title: "Mobile App Assistant (Hybrid Edge + Cloud)",
      scenario: "You build a React Native productivity app where users create tasks by typing natural text like 'Remind me to pay rent every 1st at 9am'.",
      walkthrough:
        "Sending every keystroke to GPT-4o costs money and fails offline. A fine-tuned 1B–3B vertical SLM running locally parses the command into `{ task, date, recurrence }` in 150ms offline with zero API bill — and only calls the cloud LLM when the user asks a complex planning question.",
      code: `// Model Router Pattern: cheap specialist first, frontier fallback second
async function handleRequest(input) {
  const result = await smallDomainModel.classify(input); // 40ms, ~$0.0001
  if (result.confidence >= 0.85) {
    return result; // Handles ~85% of traffic!
  }
  return await frontierLLM.solve(input); // Escalate hard edge cases
}`,
    },
    keyConcepts: [
      { term: "SLM (Small Language Model)", meaning: "Compact LLMs (roughly 0.5B–8B parameters) built for efficiency and targeted tasks." },
      { term: "Distillation", meaning: "Training a small 'student' model to imitate the outputs/reasoning of a large 'teacher' model." },
      { term: "Quantization", meaning: "Storing model weights with fewer bits (e.g., FP16 → INT4) to shrink RAM usage and speed up inference." },
      { term: "Model Routing", meaning: "Sending simple tasks to small/cheap models and complex tasks to large/smart models." },
    ],
    commonMistakes: [
      "Assuming bigger models are always better for every task — latency, cost, and privacy often matter more.",
      "Trying to make one tiny 3B model do 20 unrelated jobs instead of specializing it on one clean workflow.",
    ],
    interviewTakeaway:
      "Production AI architecture is rarely one model. Combining a fast Vertical SLM for 80%+ routine work with a frontier LLM fallback cuts both cost and latency dramatically while keeping accuracy high.",
  },
];
