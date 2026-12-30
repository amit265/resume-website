export const RETRIEVAL_PROTOCOLS_TOPICS = [
  {
    id: "how-vector-databases-work",
    threadOrder: 3,
    phase: "Phase 2: Knowledge, Retrieval & Protocols",
    phaseKey: "retrieval",
    title: "How Vector Databases Work",
    articleTitle: "Vector Database - A Deep Dive",
    difficulty: "Beginner",
    readTime: "9 min",
    tagline: "Normal databases search by exact words. Vector databases search by meaning.",
    analogy:
      "Imagine a giant library where books aren't shelved alphabetically — they're placed by topic and vibe. A book about 'making espresso' sits right next to 'roasting coffee beans' even if they never share the exact same title words. When you ask a question, you walk straight to that shelf and grab the nearest books.",
    simpleSummary:
      "A Vector Database stores text, images, or audio as long lists of numbers called embeddings (vectors). Words or sentences with similar meanings land near each other in that number space. Instead of slow exact comparisons against millions of rows, vector DBs use clever indexes like HNSW to find the closest matches in milliseconds.",
    diagram: `Text: "My laptop battery dies fast"
          │
          ▼  Embedding Model
Vector: [0.12, -0.84, 0.45, ..., 0.09]  (e.g. 1,536 numbers)
          │
          ▼  Stored in HNSW Graph Index (nearest-neighbor map)
  ┌──────────────────────────────────────────────┐
  │  Query: "short battery life on notebook"     │
  │    ──► cosine similarity check on neighbors  │
  │                                              │
  │  Top Matches:                                │
  │    0.94  "My laptop battery dies fast"   ✅  │
  │    0.88  "How to replace MacBook power cell" │
  │    0.11  "Best pizza recipe in Naples"   ❌  │
  └──────────────────────────────────────────────┘`,
    howItWorks: [
      {
        step: "1. Convert Data to Embeddings",
        detail:
          "Pass every chunk of text through an embedding model (like OpenAI `text-embedding-3-small`). It returns a fixed-size array of numbers capturing semantic meaning.",
      },
      {
        step: "2. Store Vectors + Metadata",
        detail:
          "Save each vector alongside the original text and useful filter fields (e.g., `userId`, `category`, `createdAt`, `isPublic`). Metadata filtering ensures User A never sees User B's private docs.",
      },
      {
        step: "3. Build an ANN Index (HNSW)",
        detail:
          "Checking 10 million vectors one by one (exact k-NN) is way too slow. Vector DBs use Approximate Nearest Neighbor (ANN) algorithms like HNSW — a multi-layer graph that zooms straight to the neighborhood in O(log N) hops, trading a tiny ~1% recall for 100x speed.",
      },
      {
        step: "4. Measure Similarity (Cosine / Dot / Euclidean)",
        detail:
          "Cosine Similarity measures the angle between two vectors (1.0 = same direction/meaning, 0 = unrelated). It's the most popular metric for text embeddings.",
      },
    ],
    example: {
      title: "Semantic Search with Metadata Filtering",
      scenario: "You are searching a SaaS knowledge base for a specific customer's refund policy.",
      walkthrough:
        "A user asks 'Can I get my money back?'. Keyword search misses a doc titled 'Cancellation & Reimbursement Terms'. Vector search matches it instantly because the meanings are close — while the `tenantId` filter guarantees tenant isolation.",
      code: `// Pseudocode: semantic query + strict metadata filter
const queryVector = await embed("Can I get my money back?");

const matches = await vectorDB.query({
  vector: queryVector,
  topK: 5,
  filter: { tenantId: "acme_corp", status: "published" }, // Never leak other tenants' docs!
  includeMetadata: true,
});`,
    },
    keyConcepts: [
      { term: "Embedding", meaning: "A numeric vector representing the meaning of text/image/audio." },
      { term: "Cosine Similarity", meaning: "Measures how aligned two vectors are (closer to 1 = more similar meaning)." },
      { term: "HNSW", meaning: "Hierarchical Navigable Small World — the go-to fast graph index for vector search." },
      { term: "Hybrid Search", meaning: "Combining vector search (meaning) + BM25 keyword search (exact SKUs, IDs, error codes)." },
      { term: "pgvector / Pinecone / Qdrant", meaning: "Popular vector storage options (pgvector is great if you already use Postgres!)." },
    ],
    commonMistakes: [
      "Using pure vector search for exact IDs, order numbers, or error codes — always combine with keyword search (hybrid search).",
      "Forgetting to re-embed all stored docs when switching embedding models (different models live in incompatible spaces!).",
      "Ignoring metadata filters, causing cross-user data leaks or outdated docs to appear.",
    ],
    interviewTakeaway:
      "If asked 'Do we need a separate vector database?', mention the pragmatic answer: if you're under ~1–10M vectors and already run Postgres, `pgvector` keeps architecture simple. Reach for dedicated engines (Qdrant, Pinecone, Milvus) when you hit massive scale or strict low-latency filtering.",
  },
  {
    id: "how-rag-works",
    threadOrder: 1,
    phase: "Phase 2: Knowledge, Retrieval & Protocols",
    phaseKey: "retrieval",
    title: "How RAG Works",
    articleTitle: "RAG - A Deep Dive",
    difficulty: "Beginner",
    readTime: "10 min",
    tagline: "Give an LLM an open-book exam using your own fresh, private documents so it stops guessing.",
    analogy:
      "Asking a plain LLM about your company's leave policy is like a closed-book exam — it has to guess from memory. RAG (Retrieval-Augmented Generation) turns it into an open-book exam: first find the exact 3 paragraphs from the handbook, hand them to the LLM, and say 'Answer using ONLY these pages.'",
    simpleSummary:
      "RAG connects an LLM to external data in two pipelines. Offline (Ingestion): chop documents into smart chunks, embed them, and save them in a vector database. Online (Query): take the user's question, search for the most relevant chunks (ideally hybrid search + reranker), paste them into the prompt as context, and ask the LLM to generate a grounded answer with citations.",
    diagram: `OFFLINE (Ingestion Pipeline):
  [PDF / Docs / Notion] ─► [Chunking] ─► [Embedding Model] ─► [Vector + Keyword DB]

ONLINE (Query Pipeline):
  User Question: "What is our WFH allowance?"
         │
         ▼
  [1. Hybrid Search] (Vector + BM25 keyword) ──► Top 25 candidate chunks
         │
         ▼
  [2. Reranker (Cross-Encoder)] ──────────────► Best 4 chunks (high precision)
         │
         ▼
  [3. Augmented Prompt] = Rules + Best 4 chunks + User Question
         │
         ▼
  [4. LLM Generation] ──► "Employees get ₹25,000 WFH allowance [Source: HR-Policy p.4]."`,
    howItWorks: [
      {
        step: "1. Smart Chunking (Don't break sentences blindly)",
        detail:
          "Long docs won't fit cleanly or match accurately as one huge vector. Split them into ~300–600 token chunks with small overlap (~50 tokens). Better yet: respect headings/paragraphs or use parent-child chunking (search small chunks, pass larger parent section to LLM).",
      },
      {
        step: "2. Indexing (Dense + Sparse)",
        detail:
          "Store both vector embeddings (for meaning) and BM25 keyword index (for exact terms like `ERR_AUTH_401`).",
      },
      {
        step: "3. Hybrid Retrieval + RRF",
        detail:
          "When a user asks a question, run BOTH vector search and keyword search, then merge the rankings using Reciprocal Rank Fusion (RRF) so you get the best of both worlds.",
      },
      {
        step: "4. Reranking (The Secret Quality Boost)",
        detail:
          "Fast retrieval grabs the top ~25 candidates. A slower but smarter Cross-Encoder Reranker reads (Question + Chunk) together and picks the true top 3–5 chunks.",
      },
      {
        step: "5. Grounded Generation with Citations",
        detail:
          "Inject those top chunks into the prompt and instruct the LLM: 'Only answer from the provided context. If the answer isn't there, say I don't know. Cite the source ID.'",
      },
    ],
    example: {
      title: "Production HR Policy Bot",
      scenario: "Employees ask: 'Can I carry forward unused sick leaves from 2026 to 2027?'",
      walkthrough:
        "Without RAG, the LLM makes up a generic 'usually 5-10 days'. With RAG, it retrieves Section 4.2 of the exact 2026 Employee Handbook and answers accurately with a clickable link to the policy.",
      code: `async function answerWithRAG(question) {
  // 1. Retrieve candidates via hybrid search (vector + keyword)
  const candidates = await hybridSearch(question, { topK: 20 });
  // 2. Rerank for precision
  const topDocs = await rerank(question, candidates, { topN: 4 });
  // 3. Build grounded prompt
  const context = topDocs.map((d, i) => \`[Source \${i + 1}: \${d.title}]\\n\${d.text}\`).join("\\n\\n");
  // 4. Ask LLM with strict grounding instructions
  return await llm.generate({
    system: "Answer ONLY using the sources below. Cite [Source N]. If missing, say you don't know.",
    prompt: \`Sources:\\n\${context}\\n\\nQuestion: \${question}\`,
  });
}`,
    },
    keyConcepts: [
      { term: "Chunking", meaning: "Splitting large documents into smaller, searchable pieces before embedding." },
      { term: "RRF (Reciprocal Rank Fusion)", meaning: "A simple formula to merge vector search results and keyword search results into one ranked list." },
      { term: "Reranker", meaning: "A high-precision model that re-scores the top retrieved chunks against the question before calling the LLM." },
      { term: "Citations", meaning: "Linking each claim back to the source chunk so users can verify facts instantly." },
    ],
    commonMistakes: [
      "Using naive fixed-character chunking that slices tables, code blocks, or sentences in half.",
      "Skipping hybrid search and reranking — naive vector-only RAG fails often on exact product names and numbers.",
      "Blaming the LLM for hallucinating when retrieval never fetched the right chunk in the first place.",
    ],
    interviewTakeaway:
      "When asked 'How do you improve a basic RAG pipeline?', give the exact upgrade ladder: better chunking (structure-aware / parent-child) → hybrid search (BM25 + vector + RRF) → reranker → query rewriting → separate retrieval vs faithfulness evals.",
  },
  {
    id: "how-mcp-works",
    threadOrder: 2,
    phase: "Phase 2: Knowledge, Retrieval & Protocols",
    phaseKey: "retrieval",
    title: "How MCP Works",
    articleTitle: "MCP - A Deep Dive",
    difficulty: "Beginner",
    readTime: "8 min",
    tagline: "USB-C for AI: one standard plug to connect any AI app to any tool, database, or API.",
    analogy:
      "Before USB-C, every phone, camera, and laptop needed its own weird charger cable. Before MCP (Model Context Protocol), every AI app had to write custom glue code for GitHub, Slack, Postgres, and Google Drive. MCP gives everyone ONE universal plug — build a GitHub MCP server once, and Claude, Cursor, Antigravity, or your own app can use it immediately.",
    simpleSummary:
      "MCP is an open protocol (originally introduced by Anthropic) that standardizes how AI applications (Hosts/Clients) talk to external tools and data sources (Servers) over JSON-RPC. An MCP Server exposes 3 simple things: Tools (actions the AI can run), Resources (read-only data/files), and Prompts (reusable templates).",
    diagram: `   BEFORE MCP (M × N messy integrations):       WITH MCP (M + N clean standard):
   [App 1] ──custom──► [GitHub]                 [Claude]   ─┐            ┌─► [GitHub MCP]
   [App 1] ──custom──► [Slack]                  [Cursor]   ─┼── MCP ────┼─► [Slack MCP]
   [App 2] ──custom──► [GitHub]                 [Your App] ─┘ (JSON-RPC) └─► [Postgres MCP]
   [App 2] ──custom──► [Postgres]

   MCP Server exposes:
     1. Tools     → functions AI can invoke (e.g., create_issue, run_sql)
     2. Resources → read-only context (e.g., db://schema, file://README.md)
     3. Prompts   → reusable prompt templates (e.g., "review-pr")`,
    howItWorks: [
      {
        step: "1. Host, Client, and Server Roles",
        detail:
          "The **Host** is the AI app the user sees (e.g., Cursor, Claude Desktop). Inside it, the **MCP Client** connects 1-to-1 with each **MCP Server** (a small program wrapping GitHub, Stripe, Postgres, etc.).",
      },
      {
        step: "2. Transport Layer (How messages travel)",
        detail:
          "Local MCP servers usually communicate over `stdio` (standard input/output). Remote cloud MCP servers communicate over Streamable HTTP so multiple users can connect securely with OAuth.",
      },
      {
        step: "3. Discovery (`tools/list`)",
        detail:
          "When the Host starts up, it asks the MCP Server: 'What tools do you have?' The server replies with JSON schemas describing each tool's name, purpose, and parameters.",
      },
      {
        step: "4. Execution (`tools/call`)",
        detail:
          "When the LLM decides it needs a tool, the Host calls `tools/call` on the MCP Server with the arguments. The server executes the real action, enforces permissions, and returns the result back to the LLM.",
      },
    ],
    example: {
      title: "A Tiny MCP Tool Definition (Conceptual)",
      scenario: "You want any AI assistant to safely check your production order status without writing separate plugins for each IDE or chat app.",
      walkthrough:
        "Wrap your internal `getOrderStatus(orderId)` API in an MCP server once. Now engineers can ask Claude, Cursor, or your internal Slack bot 'Why is order #4821 stuck?' and it calls the exact same standardized tool.",
      code: `// Minimal MCP server tool registration (Node/TS SDK style)
server.tool(
  "get_order_status",
  "Fetch live shipping and payment status for an order ID",
  { orderId: z.string() },
  async ({ orderId }) => {
    const order = await db.orders.findById(orderId);
    return {
      content: [{ type: "text", text: JSON.stringify(order) }],
    };
  }
);`,
    },
    keyConcepts: [
      { term: "JSON-RPC 2.0", meaning: "The lightweight JSON message format MCP uses under the hood for requests and responses." },
      { term: "Tools", meaning: "Executable actions the model can invoke (like API calls or DB queries)." },
      { term: "Resources", meaning: "Read-only data sources (files, schemas, logs) exposed for context." },
      { term: "Prompts", meaning: "Pre-built reusable prompt templates served by the MCP server." },
      { term: "stdio vs Streamable HTTP", meaning: "Local subprocess pipe vs remote web transport with auth." },
    ],
    commonMistakes: [
      "Connecting 15 MCP servers with 100+ tools into one agent — bloated tool schemas waste tokens and confuse tool selection.",
      "Exposing destructive tools (like `DROP TABLE` or `send_email`) without human-in-the-loop confirmation and strict auth scopes.",
      "Confusing MCP with RAG — RAG retrieves unstructured text chunks; MCP is a live protocol for calling tools and fetching structured data.",
    ],
    interviewTakeaway:
      "Summarize MCP in one punchy line: 'MCP turns M × N custom tool integrations into M + N using a standard JSON-RPC contract (Tools, Resources, Prompts), with auth and least-privilege permissions enforced on the server.'",
  },
  {
    id: "how-a2a-works",
    threadOrder: 5,
    phase: "Phase 2: Knowledge, Retrieval & Protocols",
    phaseKey: "retrieval",
    title: "How A2A Works",
    articleTitle: "A2A Protocol - Deep Dive",
    difficulty: "Intermediate",
    readTime: "7 min",
    tagline: "If MCP connects an agent to tools, A2A connects an agent to other independent agents.",
    analogy:
      "Think of a chef in a kitchen. MCP is how the chef uses their appliances (oven, blender, fridge). A2A (Agent-to-Agent Protocol) is how the Head Chef talks to the independent Bakery across the street: they don't need to know how the bakery's ovens work — they just check its menu (Agent Card), place an order (Task), and get the cake delivered (Artifact).",
    simpleSummary:
      "A2A (Agent-to-Agent, introduced by Google) is an open protocol that lets autonomous AI agents built by DIFFERENT teams, frameworks, or companies discover each other and collaborate over HTTP — without exposing their private prompts, internal memory, or code.",
    diagram: `   [Your Personal Travel Agent]          [Airline Booking Agent (External)]
   (Built with LangGraph)                (Built with ADK / CrewAI / Custom)
            │                                        │
            ├── 1. GET /.well-known/agent.json ─────►│  (Read Agent Card: skills & auth)
            │◄─ Agent Card: "I search & book flights"┤
            │                                        │
            ├── 2. POST tasks/send ─────────────────►│  (Send Task: "Book DEL→BLR Friday")
            │◄─ Status: "working" / SSE stream ──────┤  (May ask clarifying question!)
            │                                        │
            │◄─ Status: "completed" + Artifact ──────┤  (Returns ticket PDF & PNR)

   MCP = Agent  ◄───►  Tool / Data
   A2A = Agent  ◄───►  Agent`,
    howItWorks: [
      {
        step: "1. Discovery via Agent Card",
        detail:
          "Every A2A agent publishes a JSON 'business card' at `/.well-known/agent.json`. It lists the agent's name, endpoint URL, supported skills, input/output formats, and authentication requirements.",
      },
      {
        step: "2. Task Lifecycle (Long-Running Friendly)",
        detail:
          "Unlike a quick API call, an agent task can take seconds or hours. A2A tracks clear states: `submitted` → `working` → `input-required` (needs user clarification) → `completed` / `failed`.",
      },
      {
        step: "3. Streaming & Async Notifications",
        detail:
          "Agents can stream live progress updates using SSE (Server-Sent Events) or send webhook push notifications when a long background task finishes.",
      },
      {
        step: "4. Artifacts (Clean Deliverables)",
        detail:
          "When finished, the remote agent returns structured **Artifacts** (text, JSON, files, images) while keeping its internal chain-of-thought and private tools completely opaque (black-box privacy).",
      },
    ],
    example: {
      title: "Enterprise Employee Onboarding Across Teams",
      scenario: "A new engineer joins your company. IT, HR, and Payroll each have their own AI agents built on different stacks.",
      walkthrough:
        "The **Onboarding Orchestrator Agent** discovers the HR Agent, IT Agent, and Payroll Agent via their Agent Cards. It sends A2A tasks in parallel: HR prepares contract docs, IT provisions GitHub/Slack access (using MCP tools internally!), and Payroll sets up bank verification.",
      code: `// Example Agent Card at /.well-known/agent.json
{
  "name": "IT Provisioning Agent",
  "description": "Creates laptops, GitHub seats, and Slack accounts for new hires.",
  "url": "https://it-agent.company.com/a2a",
  "capabilities": { "streaming": true, "pushNotifications": true },
  "skills": [
    { "id": "provision-dev-access", "name": "Provision Developer Access" }
  ]
}`,
    },
    keyConcepts: [
      { term: "Agent Card", meaning: "JSON manifest at `/.well-known/agent.json` advertising an agent's skills and auth." },
      { term: "Opaque Execution", meaning: "Agents collaborate via messages and artifacts without exposing their secret prompts or internal state." },
      { term: "Task States", meaning: "`submitted`, `working`, `input-required`, `completed`, `failed`, `canceled`." },
      { term: "MCP vs A2A", meaning: "They are complementary! Agents use A2A to coordinate with each other and MCP to call their own tools." },
    ],
    commonMistakes: [
      "Thinking A2A replaces MCP — they operate at different layers (agent↔agent vs agent↔tool).",
      "Using A2A when a simple deterministic function call or REST API would be 10x simpler and faster.",
    ],
    interviewTakeaway:
      "Crisp distinction: 'Use MCP vertically (an agent reaching down to its tools & data). Use A2A horizontally (peer agents collaborating across trust or team boundaries while keeping internals private).'",
  },
];
