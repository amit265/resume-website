export const itTopics = [
  {
    id: "computer-science",
    title: "Computer Science",
    hook: "At the bottom of every app, game, and AI model are just billions of tiny switches flipping between 0 and 1.",
    coreIdea: "Computer Science is the study of computation, information, and automation—spanning hardware architecture, operating systems, networks, theory of computation, and software engineering.",
    realWorldExample: "Alan Turing's 1936 'Turing Machine' laid the mathematical foundation for all modern programmable computers.",
    keyTakeaway: "Understanding how abstractions stack—from transistors to machine code to high-level languages—makes you a far better problem solver.",
    funFact: "The first 'computer bug' was an actual moth found stuck in a relay of the Harvard Mark II computer in 1947."
  },
  {
    id: "programming-logic",
    title: "Programming Logic",
    hook: "Computers are fast, literal geniuses—they do *exactly* what you say, not what you meant.",
    coreIdea: "Programming logic is the structured use of sequences, conditionals (if/else), loops, functions, and boolean algebra to break complex problems into unambiguous steps.",
    realWorldExample: "Every traffic light controller, ATM, and checkout cart runs on deterministic conditional logic.",
    keyTakeaway: "Good code isn't just about syntax—it's about clear mental models and handling edge cases.",
    funFact: "Grace Hopper pioneered the first compiler in 1952, proving computers could translate human-readable words into machine code."
  },
  {
    id: "algorithms-and-data-structures",
    title: "Algorithms & Data Structures",
    hook: "Choosing the right data structure is the difference between a search taking 0.001 seconds or 10 hours.",
    coreIdea: "Data structures (arrays, hash maps, trees, graphs) organize data in memory; algorithms (binary search, sorting, Dijkstra's) are step-by-step recipes to process it efficiently.",
    realWorldExample: "Google Maps uses graph algorithms to find the shortest route among millions of intersections in milliseconds.",
    keyTakeaway: "Big-O notation ($O(1)$, $O(\\log n)$, $O(n^2)$) helps you predict how code scales when data grows 1,000x.",
    funFact: "Binary search can find one specific name in a sorted list of 1 billion names in at most 30 comparisons."
  },
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    hook: "AI isn't magic—it's math, massive data, and pattern recognition running at superhuman scale.",
    coreIdea: "AI is the broad field of building machines capable of tasks that typically require human intelligence, such as reasoning, perception, language understanding, and decision-making.",
    realWorldExample: "Modern LLMs (Large Language Models) predict the next token in a sequence—yet at scale, they exhibit emergent reasoning, coding, and summarization abilities.",
    keyTakeaway: "AI is best used as a force multiplier for human judgment, not a blind replacement for it.",
    funFact: "The term 'Artificial Intelligence' was coined at a 1956 Dartmouth College workshop."
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    hook: "Instead of writing rules by hand, you show the computer thousands of examples and let it figure out the rules.",
    coreIdea: "Machine Learning (ML) is a subset of AI where algorithms learn patterns from data—via supervised learning (labeled data), unsupervised learning (finding clusters), or reinforcement learning (trial and reward).",
    realWorldExample: "Email spam filters, Netflix recommendations, and credit-card fraud detection all run on ML models.",
    keyTakeaway: "Garbage in, garbage out: data quality matters more than fancy algorithms.",
    funFact: "In 1997, IBM's Deep Blue beat chess champion Garry Kasparov using search; in 2016, DeepMind's AlphaGo used ML + reinforcement learning to master Go."
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    hook: "Inspired by layers of neurons in the brain, deep learning unlocked vision, speech, and generative AI.",
    coreIdea: "Deep Learning uses multi-layered artificial neural networks to automatically learn hierarchical features from raw data—like edges → shapes → faces in images.",
    realWorldExample: "The 2017 'Transformer' architecture (using self-attention) revolutionized natural language processing and powers today's frontier AI.",
    keyTakeaway: "Deep learning thrives on scale: more data + more compute (GPUs) = dramatically better performance.",
    funFact: "GPUs originally designed for rendering 3D video games turned out to be ideal for training neural networks because both rely on massive parallel matrix math."
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    hook: "The weakest link in any security system is almost never the math—it's a human clicking a link.",
    coreIdea: "Cybersecurity protects systems, networks, and data from unauthorized access, disruption, or theft—guided by the CIA Triad: Confidentiality, Integrity, and Availability.",
    realWorldExample: "Phishing, ransomware, and SQL injection are among the most common real-world attack vectors.",
    keyTakeaway: "Use a password manager, enable 2FA (especially hardware keys/authenticator apps), and keep software updated.",
    funFact: "Over 80% of data breaches involve stolen or weak credentials."
  },
  {
    id: "cryptography",
    title: "Cryptography",
    hook: "How can two strangers send secrets over the public internet without anyone eavesdropping?",
    coreIdea: "Cryptography uses mathematics to secure communication—via symmetric encryption (shared secret key), asymmetric/public-key encryption (public + private key), and cryptographic hashing.",
    realWorldExample: "HTTPS (the padlock in your browser) uses public-key cryptography to safely exchange a session key, then encrypts your traffic.",
    keyTakeaway: "Modern encryption is so strong that brute-forcing a 256-bit key would take longer than the age of the universe.",
    funFact: "Public-key cryptography was independently invented by British intelligence (GCHQ) in 1970, but kept classified until after Diffie, Hellman, and RSA published it."
  },
  {
    id: "data-science",
    title: "Data Science",
    hook: "Data science is turning messy spreadsheets and logs into decisions that actually move the needle.",
    coreIdea: "Data science combines statistics, programming, and domain expertise to clean, analyze, visualize, and model data for actionable insights.",
    realWorldExample: "A/B testing lets companies measure whether a green button or a blue button actually increases signups—replacing guesswork with evidence.",
    keyTakeaway: "Correlation is not causation: always check for confounding variables before trusting a chart.",
    funFact: "Data scientists famously spend ~70–80% of their time cleaning and preparing messy data, not building models."
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    hook: "You don't need to buy a power plant to turn on a lamp—and you don't need to buy servers to launch a global app.",
    coreIdea: "Cloud computing delivers on-demand computing power, storage, and databases over the internet (AWS, Google Cloud, Azure) with pay-as-you-go scaling.",
    realWorldExample: "Netflix runs its entire streaming infrastructure on AWS, scaling up seamlessly during prime-time viewing.",
    keyTakeaway: "The cloud turned massive upfront capital costs into flexible operating costs, fueling the startup boom.",
    funFact: "The 'cloud' is really just massive, warehouse-sized data centers packed with millions of physical servers."
  },
  {
    id: "blockchain-technology",
    title: "Blockchain Technology",
    hook: "A shared digital ledger that nobody owns, yet everyone can verify.",
    coreIdea: "A blockchain is an append-only, cryptographically linked chain of blocks distributed across a network of nodes, using consensus mechanisms (like Proof of Work or Proof of Stake) to prevent tampering.",
    realWorldExample: "Bitcoin uses blockchain for decentralized digital currency; Ethereum added programmable 'smart contracts.'",
    keyTakeaway: "Blockchains excel at censorship-resistant, trustless coordination—though traditional databases are faster and cheaper for most everyday apps.",
    funFact: "The mysterious creator of Bitcoin, Satoshi Nakamoto, has never been publicly identified."
  },
  {
    id: "human-computer-interaction",
    title: "Human-Computer Interaction",
    hook: "If a user has to read a manual to use your app, the design failed—not the user.",
    coreIdea: "HCI studies how humans interact with computers and designs intuitive interfaces (UX/UI) grounded in cognitive psychology, accessibility, and ergonomics.",
    realWorldExample: "The 'pull-to-refresh' gesture and pinch-to-zoom became universal standards because they felt physically natural.",
    keyTakeaway: "Great technology disappears into the background, letting humans focus on their goal.",
    funFact: "Donald Norman popularized 'affordances'—design cues like a flat plate on a door that tells you 'push' without needing a sign."
  }
];
