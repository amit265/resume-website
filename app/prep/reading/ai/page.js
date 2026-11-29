import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  Sparkles,
  Cpu,
  Layers,
  Zap,
  Brain,
  Binary,
  Compass,
  Terminal,
  ShieldCheck,
  Smartphone,
  Network,
  Database,
  Search,
  Bot,
  CheckCircle2,
  ListFilter,
  Activity,
  HardDrive
} from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const metadata = {
  title: "The AI Odyssey: From First Principles to Frontier Intelligence",
  robots: { index: false, follow: false },
};

const TABLE_OF_CONTENTS = [
  { id: "prologue", title: "Prologue: The Mystery of Next-Token Prediction" },
  { id: "act-1", title: "Act 1: The Spark & First AI Winter (1950 - 1980)" },
  { id: "act-2", title: "Act 2: The Deep Learning Renaissance (1986 - 2012)" },
  { id: "act-3", title: "Act 3: The Transformer Revolution (2017)" },
  { id: "act-4", title: "Act 4: Autoregressive Scaling & The GPT Era (2018 - 2023)" },
  { id: "act-5", title: "Act 5: The Modern LLM Training Trilogy" },
  { id: "act-6", title: "Act 6: Test-Time Compute & System 2 Reasoning (2024 - 2026)" },
  { id: "act-7", title: "Act 7: Edge AI & Mobile Devices (Mobile Engineer's Perspective)" },
  { id: "act-8", title: "Act 8: Autonomous Agents & Tool Use" },
  { id: "epilogue", title: "Epilogue: How a Builder Wins" },
];

export default function AIHandbookPage() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-accent/30 pb-32">
      <SiteNav activePath="/prep" />

      {/* Header */}
      <header className="pt-32 pb-12 px-6 max-w-6xl mx-auto border-b border-border">
        <Link
          href="/prep"
          className="inline-flex items-center text-xs font-mono text-secondary hover:text-accent mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back to Mission Control Dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant="outline" className="bg-accent/10 border-accent/30 text-accent font-mono text-xs">
            <Sparkles className="w-3 h-3 mr-1 inline" /> Private Reading Vault
          </Badge>
          <span className="text-secondary text-xs font-mono flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-accent" /> 45 min comprehensive masterclass
          </span>
          <span className="text-secondary text-xs font-mono border-l border-border pl-3">
            Updated for Frontier AI (2025/2026)
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-primary">
          The AI Odyssey: <span className="text-accent">From First Principles to Frontier Intelligence</span>
        </h1>
        <p className="text-secondary text-base md:text-lg leading-relaxed max-w-4xl">
          An authoritative, end-to-end handbook tracing the mathematical, architectural, and engineering
          evolution of artificial intelligence. From Turing's foundational thesis and the Perceptron to
          backpropagation, Transformers, KV cache optimization, post-training alignment, reasoning models
          (o1, DeepSeek-R1), local mobile SLM runtimes, and autonomous agent loops.
        </p>

        {/* Mobile Quick Jump Bar */}
        <div className="mt-8 lg:hidden">
          <div className="text-xs font-mono text-secondary uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ListFilter className="w-3.5 h-3.5 text-accent" /> Quick Jump To Section
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {TABLE_OF_CONTENTS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="whitespace-nowrap px-3 py-1 rounded-full text-xs font-mono bg-surface border border-border text-secondary hover:text-accent hover:border-accent/40 transition-colors"
              >
                {idx === 0 ? "Prologue" : idx === 9 ? "Epilogue" : `Act ${idx}`}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Layout with Sticky Sidebar */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Sticky Table of Contents (Desktop Sidebar) */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-28 space-y-6">
            <div className="p-5 rounded-2xl bg-surface border border-border shadow-surface">
              <div className="text-xs font-mono uppercase tracking-wider text-accent font-bold mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Table of Contents
              </div>
              <nav className="space-y-1.5">
                {TABLE_OF_CONTENTS.map((item, idx) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block text-xs font-medium py-1.5 px-2 rounded-lg text-secondary hover:text-accent hover:bg-surface-hover transition-colors leading-snug"
                  >
                    <span className="text-accent font-mono mr-1.5">
                      {idx === 0 ? "00." : idx === 9 ? "09." : `0${idx}.`}
                    </span>
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 text-xs text-secondary leading-relaxed">
              <span className="font-semibold text-primary block mb-1">Architecture Reading Tip:</span>
              Focus on the mathematical formulas and memory calculations. Understanding the physical hardware
              constraints (memory bandwidth vs compute FLOPs) explains why models are built the way they are today.
            </div>
          </aside>

          {/* Main Article Content */}
          <article className="flex-1 min-w-0 space-y-20 text-secondary leading-relaxed">
            
            {/* PROLOGUE */}
            <section id="prologue" className="scroll-mt-28 space-y-6">
              <Badge variant="outline" className="border-border text-xs font-mono">
                Foundational Framing
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Prologue: The Mystery of Next-Token Prediction
              </h2>
              <p className="text-base leading-relaxed">
                In October 1950, British mathematician Alan Turing opened his seminal paper in <em>Mind</em>,
                titled <strong className="text-primary">"Computing Machinery and Intelligence"</strong>, with a question
                disarmingly elementary yet epochal: <em className="text-primary font-serif">"Can machines think?"</em>
              </p>
              <p>
                Recognizing the semantic ambiguity of the words "machine" and "think", Turing replaced the inquiry
                with an operational test: the <strong className="text-primary">Imitation Game</strong>. If an interrogator
                communicating purely through typed text cannot reliably distinguish between a human and a digital
                computer, the machine has cleared any practical threshold of functional intelligence.
              </p>
              <p>
                For over sixty years following Turing's proposal, computer science attempted to engineer thinking
                machines by explicitly translating human knowledge into deterministic, formal logic: cathedrals of
                symbolic rules, ontology trees, and Boolean deduction. If an animal has wings and feathers, it is a bird.
                If a patient presents with elevated transaminases and jaundice, test for viral hepatitis.
              </p>
              <p>
                Yet these hand-coded systems broke down the instant they collided with the ambiguity, noise, and infinite
                edge cases of the physical universe. They were brilliant at calculating ballistic orbital trajectories to
                the Moon, but utterly paralyzed when asked to recognize a handwritten digit <code className="text-accent bg-surface px-1.5 py-0.5 rounded font-mono">3</code> or
                interpret the tone of a sarcastic sentence.
              </p>

              <div className="p-6 rounded-2xl bg-surface border border-accent/30 shadow-surface my-6">
                <div className="flex items-center gap-2 text-accent font-mono text-sm font-bold mb-2">
                  <Compass className="w-4 h-4" /> The Modern Synthesis
                </div>
                <p className="text-sm text-secondary leading-relaxed">
                  The profound revelation of modern artificial intelligence is that intelligence did not emerge from
                  handcrafted rules. It emerged from an astonishingly simple, universal objective function:
                  <strong className="text-primary"> predicting the next token in a sequence</strong>, parameterized
                  over hundreds of billions of numerical weights and trained on petabytes of human civilization's
                  textual, visual, and mathematical output.
                </p>
              </div>

              <p>
                To genuinely master modern AI, an engineer cannot treat Large Language Models as magic black boxes.
                One must understand how matrix multiplications, calculus chain rules, attention geometries, and memory
                bandwidth constraints combine to turn raw electricity into reasoning. This handbook is the complete
                chronicle of that odyssey.
              </p>
            </section>

            {/* ACT 1 */}
            <section id="act-1" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 1 (1950 - 1980)
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  The Spark &amp; First AI Winter
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  From Dartmouth and Perceptrons to the XOR Mathematical Proof and the Lisp Machine Collapse
                </p>
              </div>

              {/* 1.1 Dartmouth Workshop */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">1.1</span> The Dartmouth Workshop (1956) &amp; The Two Warring Camps
                </h3>
                <p>
                  In the summer of 1956, a small group of mathematicians and scientists gathered at Dartmouth College
                  for the <strong className="text-primary">Dartmouth Summer Research Project on Artificial Intelligence</strong>,
                  organized by John McCarthy (who coined the term "Artificial Intelligence"), Marvin Minsky, Claude Shannon,
                  and Nathaniel Rochester. Their founding proposal stated:
                </p>
                <blockquote className="border-l-2 border-accent pl-4 italic text-sm text-primary/90 bg-surface/40 py-2.5 rounded-r-lg">
                  "Every aspect of learning or any other feature of intelligence can in principle be so precisely
                  described that a machine can be made to simulate it."
                </blockquote>
                <p>
                  Almost immediately, the field splintered into two fundamentally opposing philosophical and architectural
                  paradigms:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <Card className="p-5 bg-surface/50 border-border">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm mb-2">
                      <Binary className="w-4 h-4 text-accent" /> 1. Symbolic AI (GOFAI)
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Championed by Allen Newell, Herbert Simon, and John McCarthy. Premised on the
                      <strong> Physical Symbol System Hypothesis</strong>: intelligence is formal symbol manipulation.
                      Knowledge is explicitly modeled as predicate logic, production rules, and decision trees.
                      Dominated the early era via Lisp programming and specialized inference engines.
                    </p>
                  </Card>

                  <Card className="p-5 bg-surface/50 border-border">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm mb-2">
                      <Network className="w-4 h-4 text-accent" /> 2. Connectionism (Neural Nets)
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Championed by Frank Rosenblatt, Warren McCulloch, and Walter Pitts. Premised on biological
                      inspiration: intelligence emerges from massive networks of simple, interconnected mathematical
                      nodes (artificial neurons) that learn by adjusting numerical connection weights based on error feedback.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 1.2 Rosenblatt Perceptron */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">1.2</span> Frank Rosenblatt's Perceptron (1958) &amp; Custom Hardware
                </h3>
                <p>
                  In 1958, at the Cornell Aeronautical Laboratory, Frank Rosenblatt created the
                  <strong className="text-primary"> Perceptron</strong>. The Perceptron calculated a linear combination
                  of input features weighted by numerical coefficients, passed the scalar through a step-threshold
                  activation function, and produced a binary output:
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary overflow-x-auto">
                  <div className="text-secondary mb-1"># Mathematical Formulation of Single-Layer Perceptron</div>
                  {String.raw`y = f\left(\sum_{i=1}^{d} w_i x_i + b\right) = f(\mathbf{w}^T \mathbf{x} + b), \quad \text{where } f(z) = \begin{cases} 1 & \text{if } z \ge 0 \\ 0 & \text{if } z < 0 \end{cases}`}
                </div>

                <p>
                  Rosenblatt did not just write software; he constructed physical hardware: the <strong className="text-primary">Mark I Perceptron</strong>.
                  It featured a grid of 400 cadmium-sulfide photocells (a 20x20 pixel retina) wired to motorized
                  potentiometers. When the machine made a classification error, electric motors physically rotated the
                  potentiometers, adjusting electrical resistance to update the weights. The New York Times boldly
                  reported that the Navy expected the Perceptron would soon be able to walk, talk, see, write, and be
                  conscious of its own existence.
                </p>
              </div>

              {/* 1.3 Minsky Papert XOR Proof */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">1.3</span> The 1969 XOR Proof: The Mathematical Knife that Caused the First Winter
                </h3>
                <p>
                  In 1969, MIT AI Lab founders Marvin Minsky and Seymour Papert published their devastating mathematical
                  monograph, <strong className="text-primary">"Perceptrons"</strong>. They proved that a single-layer
                  perceptron is geometrically constrained to computing a linear decision boundary (a hyperplane).
                </p>
                <p>
                  While linear classifiers can trivially separate logical operations like <code className="text-accent bg-surface px-1 py-0.5 rounded font-mono">AND</code> and
                  <code className="text-accent bg-surface px-1 py-0.5 rounded font-mono"> OR</code>, they are mathematically incapable of solving non-linearly separable functions,
                  the most elementary of which is <strong className="text-primary">XOR (Exclusive-OR)</strong>:
                </p>

                {/* XOR Truth Table Card */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <div className="p-4 rounded-xl bg-surface border border-border">
                    <div className="text-xs font-mono font-bold text-accent mb-2">XOR Truth Table</div>
                    <table className="w-full text-xs font-mono text-secondary">
                      <thead>
                        <tr className="border-b border-border text-primary">
                          <th className="py-1 text-left">Input x1</th>
                          <th className="py-1 text-left">Input x2</th>
                          <th className="py-1 text-left">XOR Output</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50">
                        <tr><td className="py-1">0</td><td className="py-1">0</td><td className="py-1 text-primary">0</td></tr>
                        <tr><td className="py-1">0</td><td className="py-1">1</td><td className="py-1 text-accent font-bold">1</td></tr>
                        <tr><td className="py-1">1</td><td className="py-1">0</td><td className="py-1 text-accent font-bold">1</td></tr>
                        <tr><td className="py-1">1</td><td className="py-1">1</td><td className="py-1 text-primary">0</td></tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-2">
                    <div className="font-mono font-bold text-accent">The Geometric Impossibility</div>
                    <p>
                      Plotting these 4 points in a 2D Cartesian plane reveals that points (0,1) and (1,0) have label 1,
                      while (0,0) and (1,1) have label 0.
                    </p>
                    <p className="text-primary font-medium">
                      No single straight line (hyperplane) can separate the 1s from the 0s. A multi-layer network with
                      non-linear hidden layers was required, but in 1969, no mathematical algorithm was known to train
                      multi-layer networks.
                    </p>
                  </div>
                </div>

                <p>
                  The impact of Minsky and Papert's critique was catastrophic. Funding bodies concluded neural networks
                  were a theoretical dead end. The UK's <strong className="text-primary">Lighthill Report (1973)</strong> delivered
                  a damning assessment of AI research, while DARPA sharply curtailed basic research grants. The field plunged
                  into the <strong className="text-primary">First AI Winter (1974 - 1980)</strong>.
                </p>
              </div>

              {/* 1.4 Expert Systems and 1987 Collapse */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">1.4</span> The Expert Systems Boom &amp; The 1987 Lisp Machine Collapse
                </h3>
                <p>
                  In the late 1970s and 1980s, Symbolic AI resurrected commercial funding via <strong className="text-primary">Expert Systems</strong>.
                  Pioneered by Edward Feigenbaum, these systems encoded domain-specific human knowledge into thousands
                  of <code className="text-accent bg-surface px-1 py-0.5 rounded font-mono">IF premise THEN conclusion</code> rules:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-xs text-secondary">
                  <li><strong className="text-primary">DENDRAL:</strong> Stanford project analyzing mass spectrometry data to deduce organic chemical structures.</li>
                  <li><strong className="text-primary">MYCIN:</strong> Backward-chaining expert system identifying blood-borne bacterial pathogens with certainty factors.</li>
                  <li><strong className="text-primary">XCON (eXpert CONfigurer):</strong> Rule-based engine developed for Digital Equipment Corporation (DEC) that saved an estimated $40 million annually configuring VAX computer orders.</li>
                </ul>
                <p>
                  To run these massive rule engines, companies bought expensive, specialized hardware known as
                  <strong className="text-primary"> Lisp Machines</strong> manufactured by vendors like Symbolics, LMI,
                  and Texas Instruments. These computers featured custom microarchitectures optimized for tagged memory
                  and hardware garbage collection.
                </p>
                <p>
                  The bubble burst violently in 1987. Commodity workstations from Sun Microsystems and personal computers
                  powered by the Intel 80386 processor rapidly surpassed specialized Lisp hardware in raw FLOPS and memory
                  bandwidth, at a fraction of the cost. The Lisp machine market collapsed overnight; Symbolics went bankrupt;
                  expert systems proved fragile and notoriously unmaintainable when rules scaled beyond a few thousand.
                  The <strong className="text-primary">Second AI Winter</strong> descended.
                </p>
              </div>
            </section>

            {/* ACT 2 */}
            <section id="act-2" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 2 (1986 - 2012)
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  The Deep Learning Renaissance
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  Backpropagation, Vanishing Gradients, LeNet-5, and the 2012 ImageNet Breakthrough
                </p>
              </div>

              {/* 2.1 Backpropagation */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">2.1</span> The Rediscovery of Backpropagation (1986)
                </h3>
                <p>
                  In 1986, David Rumelhart, Geoffrey Hinton, and Ronald Williams published a landmark paper in <em>Nature</em>:
                  <strong className="text-primary"> "Learning representations by back-propagating errors"</strong>. While the
                  chain rule of calculus had been applied to control systems earlier (by Seppo Linnainmaa and Paul Werbos),
                  Hinton and his colleagues demonstrated that backpropagation allowed multi-layer neural networks to learn
                  internal, non-linear representations, effortlessly overcoming the XOR limitation.
                </p>
                
                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary overflow-x-auto space-y-2">
                  <div className="text-secondary"># The Backpropagation Error Derivative (Chain Rule)</div>
                  <div>{String.raw`\frac{\partial \mathcal{L}}{\partial w_{ij}^{(l)}} = \delta_i^{(l)} a_j^{(l-1)}`}</div>
                  <div className="text-secondary mt-1"># Error term propagated backwards through layers:</div>
                  <div>{String.raw`\delta_i^{(l)} = \left(\sum_k \delta_k^{(l+1)} w_{ki}^{(l+1)}\right) \cdot \sigma'\left(z_i^{(l)}\right)`}</div>
                </div>

                <p>
                  By taking the partial derivative of the scalar loss with respect to every weight in the network,
                  weights could be systematically updated via <strong className="text-primary">Gradient Descent</strong>:
                  <code className="text-accent bg-surface px-1.5 py-0.5 rounded font-mono">{String.raw`w := w - \eta \nabla \mathcal{L}(w)`}</code>.
                  Neural networks were back in contention.
                </p>
              </div>

              {/* 2.2 Vanishing Gradient */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">2.2</span> The Vanishing Gradient Problem: The Mathematical Wall
                </h3>
                <p>
                  Despite backpropagation, training networks deeper than 3 or 4 layers remained nearly impossible
                  throughout the 1990s. The culprit was the <strong className="text-primary">Vanishing Gradient Problem</strong>,
                  caused by standard activation functions like the <strong className="text-primary">Sigmoid</strong> and <strong className="text-primary">Tanh</strong>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-surface border border-border">
                    <span className="text-accent font-bold">Sigmoid Function:</span>
                    <div className="my-1.5 text-primary">{String.raw`\sigma(z) = \frac{1}{1 + e^{-z}}`}</div>
                    <span className="text-secondary">Derivative: \sigma'(z) = \sigma(z)(1 - \sigma(z))</span>
                    <div className="text-xs text-error font-sans mt-2">
                      Peak derivative is only <strong>0.25</strong> (at z=0). For large positive or negative z, derivative saturates to 0!
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface border border-border">
                    <span className="text-accent font-bold">Hyperbolic Tangent (Tanh):</span>
                    <div className="my-1.5 text-primary">{String.raw`\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}`}</div>
                    <span className="text-secondary">Derivative: \tanh'(z) = 1 - \tanh^2(z)</span>
                    <div className="text-xs text-error font-sans mt-2">
                      Peak derivative is <strong>1.0</strong>, but saturates toward 0 as soon as |z| &gt; 2.
                    </div>
                  </div>
                </div>

                <p>
                  When backpropagating through $L$ consecutive layers, the gradient at layer 1 is proportional to the product
                  of $L$ activation derivatives:
                </p>
                <div className="p-3 rounded-lg bg-surface/50 border border-border font-mono text-xs text-primary">
                  {String.raw`\nabla_{w^{(1)}} \mathcal{L} \propto \prod_{l=1}^L \sigma'\left(z^{(l)}\right) \le (0.25)^L`}
                </div>
                <p>
                  For a 10-layer network, {String.raw`$(0.25)^{10} \approx 9.5 \times 10^{-7}$`}. The gradient decayed exponentially
                  to zero before it could reach the earliest layers. The early feature-extracting layers received virtually no
                  weight updates and remained trapped in their random initialization.
                </p>
              </div>

              {/* 2.3 LeNet-5 */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">2.3</span> Yann LeCun's LeNet-5 (1998) &amp; Spatial Convolutions
                </h3>
                <p>
                  In 1998 at AT&amp;T Bell Laboratories, Yann LeCun, Léon Bottou, Yoshua Bengio, and Patrick Haffner introduced
                  <strong className="text-primary"> LeNet-5</strong>, establishing the architecture of the modern Convolutional
                  Neural Network (CNN). Built to read handwritten digits on bank checks and postal zip codes (the MNIST dataset),
                  LeNet-5 introduced three core concepts:
                </p>
                <ul className="list-disc pl-6 space-y-1.5 text-xs text-secondary">
                  <li><strong className="text-primary">Local Receptive Fields:</strong> Neurons connect only to a small localized patch of pixels, matching spatial coherence.</li>
                  <li><strong className="text-primary">Shared Weights (Convolution Kernels):</strong> The same 2D filter slides across the entire image, guaranteeing translation invariance and reducing parameter count by orders of magnitude compared to fully connected layers.</li>
                  <li><strong className="text-primary">Spatial Subsampling (Pooling):</strong> Downsampling feature maps to retain essential visual features while reducing sensitivity to shifts and distortions.</li>
                </ul>
              </div>

              {/* 2.4 AlexNet */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">2.4</span> The 2012 ImageNet Moment: AlexNet &amp; The GPU Revolution
                </h3>
                <p>
                  In September 2012, the dam broke. Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton submitted
                  <strong className="text-primary"> AlexNet</strong> to the ImageNet Large Scale Visual Recognition Challenge
                  (ILSVRC), classifying 1.2 million high-resolution images into 1,000 categories.
                </p>
                <p>
                  Previous state-of-the-art computer vision systems relied on hand-engineered feature extractors (SIFT, HOG,
                  bag-of-visual-words) combined with Support Vector Machines, achieving an error rate of ~26%.
                  AlexNet achieved an unprecedented <strong className="text-accent">15.3% top-5 error rate</strong>, beating the
                  runner-up by more than 10.8 percentage points. It was an intellectual landslide that permanently altered
                  the trajectory of computer science.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <div className="text-accent font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5" /> 1. Gaming GPUs
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Krizhevsky wrote hand-tuned CUDA assembly to distribute training across two consumer
                      <strong> NVIDIA GeForce GTX 580</strong> graphics cards (3GB VRAM each), performing parallel matrix multiplications 30x faster than CPUs.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-accent font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> 2. ReLU Activation
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Replaced Sigmoid/Tanh with <strong>ReLU (Rectified Linear Unit)</strong>: $f(x) = \max(0, x)$.
                      Its derivative is exactly $1$ for all positive values, completely curing vanishing gradients and speeding up gradient descent by 6x.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-accent font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5" /> 3. Dropout Regularization
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      During training, <strong>Dropout ($p = 0.5$)</strong> randomly zeroed out 50% of hidden neurons on each forward pass,
                      preventing complex co-adaptations of features and dramatically reducing overfitting on millions of parameters.
                    </p>
                  </Card>
                </div>
              </div>
            </section>

            {/* ACT 3 */}
            <section id="act-3" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 3 (2017)
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  The Transformer Revolution
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  Sequential Recurrence Bottlenecks, Scaled Dot-Product Attention, RoPE, and Layer Normalization
                </p>
              </div>

              {/* 3.1 Recurrent Bottlenecks */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">3.1</span> The Fall of Recurrent Networks (RNNs, LSTMs, GRUs)
                </h3>
                <p>
                  Following AlexNet's success in vision, natural language processing adopted recurrent architectures:
                  standard Recurrent Neural Networks (RNNs), Long Short-Term Memory networks (LSTMs, Hochreiter &amp; Schmidhuber 1997),
                  and Gated Recurrent Units (GRUs, Cho et al. 2014).
                </p>
                <p>
                  Recurrent models process language sequentially, consuming token $x_t$ and updating a hidden state vector $h_t$:
                  <code className="text-accent bg-surface px-1.5 py-0.5 rounded font-mono">{String.raw`h_t = \tanh(W_{hh} h_{t-1} + W_{xh} x_t + b)`}</code>.
                  This architecture suffered from two catastrophic mathematical bottlenecks:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <span className="text-error font-mono text-xs font-bold block mb-1">
                      1. Sequential Processing Bottleneck: O(N)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Token $t$ cannot be processed until token $t-1$ finishes. This temporal dependency completely prevented
                      horizontal parallelization across thousands of GPU cores during training. Modern GPUs with tens of
                      thousands of ALU units sat idling, starved of parallel workloads.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <span className="text-error font-mono text-xs font-bold block mb-1">
                      2. Information Bottleneck &amp; Catastrophic Forgetting
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      An entire document had to be compressed into a single, fixed-size vector $h_t$. In sequences of
                      hundreds or thousands of tokens, gradients backpropagating through time suffered from vanishing
                      or exploding values, causing the network to forget crucial facts from the beginning of the context.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 3.2 Attention Is All You Need */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">3.2</span> "Attention Is All You Need" (Vaswani et al., 2017)
                </h3>
                <p>
                  In June 2017, an eight-author team from Google Brain and Google Research (Ashish Vaswani, Noam Shazeer,
                  Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan Gomez, Łukasz Kaiser, and Illia Polosukhin) published
                  <strong className="text-primary"> "Attention Is All You Need"</strong>.
                </p>
                <p>
                  Their radical architectural proposal was to discard recurrence entirely. Instead of passing state sequentially,
                  the model ingests the entire sequence simultaneously and enables every token to directly attend to every other
                  token in constant $O(1)$ path length, using <strong className="text-primary">Scaled Dot-Product Attention</strong>:
                </p>

                {/* Formula Callout */}
                <div className="p-5 rounded-2xl bg-surface border border-accent/30 shadow-surface my-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-accent font-bold mb-2 flex items-center gap-2">
                    <Cpu className="w-4 h-4" /> Scaled Dot-Product Attention Equation
                  </div>
                  <div className="p-4 rounded-xl bg-background border border-border font-mono text-sm sm:text-base text-primary overflow-x-auto text-center font-bold">
                    {String.raw`\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{Q K^T}{\sqrt{d_k}}\right) V`}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs font-mono text-secondary">
                    <div className="p-2.5 rounded-lg bg-surface-hover/50">
                      <strong className="text-primary">Query (Q):</strong> "What information am I looking for?" (dim: $N \times d_k$)
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-hover/50">
                      <strong className="text-primary">Key (K):</strong> "What information do I offer?" (dim: $M \times d_k$)
                    </div>
                    <div className="p-2.5 rounded-lg bg-surface-hover/50">
                      <strong className="text-primary">Value (V):</strong> "What is my actual content?" (dim: $M \times d_v$)
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-xs leading-relaxed">
                  <h4 className="font-bold text-primary font-mono text-sm">
                    Why scale by {String.raw`$\sqrt{d_k}$`}? The Mathematical Variance Proof:
                  </h4>
                  <p>
                    Assume the components of vector $q$ and vector $k$ are independent random variables with mean 0
                    and unit variance 1. The dot product is:
                  </p>
                  <div className="p-2.5 rounded-lg bg-surface border border-border font-mono text-primary">
                    {String.raw`q \cdot k = \sum_{i=1}^{d_k} q_i k_i, \quad \mathbb{E}[q \cdot k] = 0, \quad \text{Var}(q \cdot k) = \sum_{i=1}^{d_k} \text{Var}(q_i k_i) = d_k`}
                  </div>
                  <p>
                    For large dimensions (e.g., $d_k = 64$ or $128$), the variance of the dot product is $d_k$, meaning
                    the dot products grow significantly in magnitude. When inputs to the <code className="text-accent bg-surface px-1 py-0.5 rounded font-mono">softmax</code> function
                    become large, the softmax function yields extremely sharp distributions where the winning token receives
                    probability near 1.0, while all other tokens receive near 0.0.
                  </p>
                  <p className="text-primary font-medium">
                    In this saturated regime, the derivative of the softmax function approaches zero ({String.raw`$\frac{\partial \text{softmax}_i}{\partial z_j} \approx 0$`}),
                    leading back to vanishing gradients! Dividing by {String.raw`$\sqrt{d_k}$`} normalizes the variance back to 1.0,
                    keeping softmax outputs in a healthy gradient zone.
                  </p>
                </div>
              </div>

              {/* 3.3 Multi-Head Attention */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">3.3</span> Multi-Head Attention: Subspace Projections
                </h3>
                <p>
                  Rather than computing a single attention function with {String.raw`$d_{\text{model}}$`}-dimensional keys, queries, and values,
                  Vaswani et al. discovered it is vastly more expressive to linearly project $Q, K, V$ into $h$ different,
                  lower-dimensional learned subspaces:
                </p>
                <div className="p-3.5 rounded-xl bg-surface border border-border font-mono text-xs text-primary overflow-x-auto">
                  {String.raw`\text{MultiHead}(Q, K, V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h) W^O, \quad \text{where } \text{head}_i = \text{Attention}(Q W_i^Q, K W_i^K, V W_i^V)`}
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  <strong className="text-primary font-semibold">The Intuition:</strong> A single attention head can only produce
                  one set of attention weights, averaging together disparate semantic interactions. With multiple heads (e.g., $h = 32$ or $64$),
                  different heads specialize: one head tracks grammatical subject-verb agreements; another resolves pronoun coreference
                  (linking "it" to "the animal" across a 500-word paragraph); another attends purely to the immediately preceding token;
                  and another detects closing quotation marks.
                </p>
              </div>

              {/* 3.4 Positional Encodings: Sinusoidal to RoPE */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">3.4</span> Positional Encodings: From Sinusoidal to Rotary Embeddings (RoPE)
                </h3>
                <p>
                  Because self-attention is permutation-invariant (calculating dot products between tokens regardless of order),
                  the Transformer has zero inherent concept of word order. The sentence <em>"Dog bites man"</em> produces the exact
                  same attention scores as <em>"Man bites dog"</em> unless positional information is injected:
                </p>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface border border-border text-xs space-y-1.5">
                    <span className="font-mono text-accent font-bold">1. Sinusoidal Encodings (Vaswani 2017)</span>
                    <p className="text-secondary leading-relaxed">
                      Added fixed trigonometric frequencies:
                      <span className="block my-1.5 font-mono text-primary">
                        {String.raw`PE_{(pos, 2i)} = \sin(pos / 10000^{2i/d})`} and {String.raw`PE_{(pos, 2i+1)} = \cos(pos / 10000^{2i/d})`}
                      </span>
                      Allowed the model to learn to attend to relative positions because {String.raw`$PE_{pos+k}$`} can be represented as a linear function of {String.raw`$PE_{pos}$`}.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs space-y-1.5">
                    <span className="font-mono text-accent font-bold">2. Learned Absolute Embeddings (BERT, GPT-2)</span>
                    <p className="text-secondary leading-relaxed">
                      Assigned a dedicated learned vector for each absolute index ($0, 1, \dots, 2047$). Major limitation:
                      the model could not extrapolate to sequence lengths beyond what it saw during training.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-accent/40 text-xs space-y-2">
                    <span className="font-mono text-accent font-bold">3. Rotary Position Embeddings (RoPE - Su et al., 2021)</span>
                    <p className="text-secondary leading-relaxed">
                      Standard in contemporary foundation models (LLaMA, Mistral, Qwen, DeepSeek). Instead of adding vectors,
                      RoPE <strong className="text-primary">rotates</strong> the Query and Key vectors in 2D complex coordinate planes
                      by an angle proportional to the token's position $m$:
                    </p>
                    <div className="p-2 rounded bg-background border border-border font-mono text-primary text-center">
                      {String.raw`\mathbf{R}_m = \text{diag}\left(R_{\Theta, 1}^m, R_{\Theta, 2}^m, \dots, R_{\Theta, d/2}^m\right), \quad \text{where } R_{\Theta, i}^m = \begin{pmatrix} \cos(m\theta_i) & -\sin(m\theta_i) \\ \sin(m\theta_i) & \cos(m\theta_i) \end{pmatrix}`}
                    </div>
                    <p className="text-primary font-medium">
                      The dot product between rotated vectors satisfies: {String.raw`$\langle \mathbf{R}_m q, \mathbf{R}_n k \rangle = g(q, k, m - n)$`}.
                      The attention score depends purely on the <em>relative distance</em> $(m - n)$ between tokens, enabling clean
                      context extension (via YaRN or NTK-aware RoPE scaling) from 4k up to 128k+ tokens.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3.5 Normalization & Pre-LN vs Post-LN */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">3.5</span> LayerNorm, RMSNorm, &amp; The Pre-LN Stabilization
                </h3>
                <p>
                  In the original 2017 Transformer, Vaswani used <strong className="text-primary">Post-LN</strong>:
                  Layer Normalization was applied <em>after</em> the residual addition:
                  <code className="text-accent bg-surface px-1.5 py-0.5 rounded font-mono">{String.raw`x_{l+1} = \text{LN}(x_l + \text{SubLayer}(x_l))`}</code>.
                  This caused gradients near the output layers to be excessively large, requiring strict learning rate warmups
                  to avoid training divergence.
                </p>
                <p>
                  Modern LLMs uniformly adopt <strong className="text-primary">Pre-LN</strong> (or Pre-RMSNorm):
                </p>
                <div className="p-3.5 rounded-xl bg-surface border border-border font-mono text-xs text-primary overflow-x-auto">
                  {String.raw`x_{l+1} = x_l + \text{SubLayer}(\text{RMSNorm}(x_l))`}
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  With Pre-LN, the residual connection $x_l$ forms an unimpeded identity highway for gradients to flow
                  backwards directly from the final layer to the initial token embeddings, allowing stable training of 100+ layer
                  networks without fragile warmup schedules. Modern architectures also replace standard LayerNorm with
                  <strong className="text-primary"> RMSNorm</strong> (Root Mean Square Normalization), which discards the mean-centering
                  step to achieve a 10% to 50% speedup on GPU memory kernels with zero drop in convergence quality.
                </p>
              </div>
            </section>

            {/* ACT 4 */}
            <section id="act-4" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 4 (2018 - 2023)
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Autoregressive Scaling &amp; The GPT Era
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  Causal Masking, Chinchilla Scaling Laws, KV Cache Memory Math, and Grouped-Query Attention (GQA)
                </p>
              </div>

              {/* 4.1 Causal vs Bidirectional */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">4.1</span> Causal Masking vs. Bidirectional Encoders (BERT)
                </h3>
                <p>
                  Following the 2017 Transformer paper, the community bifurcated into two architectural philosophies:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <span className="text-primary font-mono text-xs font-bold block mb-1">
                      Bidirectional Encoder (e.g., BERT - Devlin et al. 2018)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Every token attends simultaneously to past and future tokens. Trained via <strong>Masked Language Modeling (MLM)</strong>:
                      randomly masking 15% of tokens and predicting the blanks. Excellent for classification and sentence embeddings,
                      but cannot generate flowing text autoregressively.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <span className="text-accent font-mono text-xs font-bold block mb-1">
                      Causal Decoder-Only (e.g., GPT - Radford et al.)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Tokens are strictly restricted from seeing future tokens via an upper-triangular mask setting attention scores
                      to {String.raw`$-\infty$`}: {String.raw`$M_{ij} = -\infty$ for $j > i$`}. Enforces the chain rule of probability:
                      {String.raw`$P(x_1, \dots, x_T) = \prod_{t=1}^T P(x_t \mid x_{<t})$`}.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 4.2 GPT Progression */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">4.2</span> The GPT Milestone Progression: The Scaling Hypothesis
                </h3>
                <p>
                  OpenAI doubled down on what became known as the <strong className="text-primary">Scaling Hypothesis</strong>:
                  the proposition that intelligence is not an intricate hand-crafted algorithm, but an emergent property of
                  scaling compute, parameters, and datasets on a simple predictive objective:
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-surface border border-border text-xs leading-relaxed">
                    <strong className="text-primary font-mono">GPT-1 (2018 - 117M parameters):</strong> Demonstrated that generative
                    pretraining on unlabeled text followed by supervised fine-tuning on specific tasks outperformed task-specific models.
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface border border-border text-xs leading-relaxed">
                    <strong className="text-primary font-mono">GPT-2 (2019 - 1.5B parameters):</strong> <em>"Language Models are Unsupervised Multitask Learners"</em>.
                    Showed that at sufficient scale, a language model could perform translation, summarization, and question-answering
                    zero-shot, simply conditioned on prompt text without any gradient updates.
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface border border-border text-xs leading-relaxed">
                    <strong className="text-primary font-mono">GPT-3 (2020 - 175B parameters):</strong> The in-context learning revolution.
                    Demonstrated <strong className="text-primary">Few-Shot In-Context Learning</strong>: providing 2 or 3 examples in the prompt
                    enabled the model to learn new patterns dynamically in forward-pass activations, exhibiting meta-learning.
                  </div>
                </div>
              </div>

              {/* 4.3 Chinchilla Scaling Laws */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">4.3</span> Chinchilla Scaling Laws (Hoffmann et al., DeepMind 2022)
                </h3>
                <p>
                  In 2020, Jared Kaplan et al. (OpenAI) published empirical scaling laws suggesting that to maximize model capability
                  given a compute budget, parameter count should be scaled much more aggressively than training token volume
                  ({String.raw`$N \propto C^{0.73}, D \propto C^{0.27}$`}).
                </p>
                <p>
                  In 2022, Jordan Hoffmann and the DeepMind team audited these results in their landmark paper
                  <strong className="text-primary"> "Training Compute-Optimal Large Language Models"</strong> (introducing Chinchilla).
                  They proved that Kaplan's learning rate schedule had biased the conclusions. In reality:
                </p>

                <div className="p-4 rounded-xl bg-surface border border-accent/30 font-mono text-xs text-primary text-center">
                  {String.raw`N \propto C^{0.5}, \quad D \propto C^{0.5} \implies \text{Tokens and Parameters should scale in equal proportion!}`}
                </div>

                <p className="text-xs text-secondary leading-relaxed">
                  <strong className="text-primary font-semibold">The Compute-Optimal Ratio:</strong> A compute-optimal model
                  requires approximately <strong className="text-accent">20 training tokens per parameter</strong>.
                  GPT-3 (175 billion parameters trained on 300 billion tokens) had been severely undertrained. DeepMind trained
                  Chinchilla (70B parameters on 1.4 trillion tokens) with the same compute budget as Gopher (280B), and Chinchilla
                  outperformed Gopher and GPT-3 across virtually every benchmark while being 4x smaller at inference time.
                  This paper directly inspired Meta's LLaMA series.
                </p>
              </div>

              {/* 4.4 KV Cache & Memory Math */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">4.4</span> The KV Cache: Memory-Bandwidth vs. Compute-Bound Decoding
                </h3>
                <p>
                  When running an autoregressive LLM, inference consists of two fundamentally distinct phases:
                </p>
                <ol className="list-decimal pl-6 space-y-2 text-xs text-secondary">
                  <li>
                    <strong className="text-primary">The Prefill Phase:</strong> Ingests the initial prompt of $N$ tokens simultaneously.
                    All tokens are multiplied across weight matrices in parallel. High <strong className="text-primary">Arithmetic Intensity</strong>
                    (FLOPs per byte of memory loaded). This phase is heavily <strong className="text-accent">Compute-Bound</strong>, saturating GPU tensor cores.
                  </li>
                  <li>
                    <strong className="text-primary">The Decoding Phase:</strong> Generates one new token at a time. To generate token $t+1$,
                    the model needs to compute attention against all previous tokens $1 \dots t$. If we recalculated them every step,
                    generating $T$ tokens would cost $O(T^2)$ matrix multiplications.
                  </li>
                </ol>

                <p>
                  The solution is the <strong className="text-primary">KV Cache</strong>: storing the Key ($K$) and Value ($V$)
                  vectors for all past tokens in GPU High-Bandwidth Memory (HBM). During decoding, we only compute $q_t$ for the
                  single new token, retrieve the cached $K$ and $V$ tensors from memory, append $k_t$ and $v_t$, and compute attention.
                </p>
                
                <p>
                  However, this turns generation into a <strong className="text-error font-medium">Memory-Bandwidth Bound</strong> problem.
                  For every single token generated, the GPU must stream gigabytes of model weights and cached KV tensors from HBM into SRAM
                  to perform a small number of floating point operations.
                </p>

                {/* KV Cache Formula Callout */}
                <div className="p-5 rounded-2xl bg-surface border border-border shadow-surface space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-accent font-bold flex items-center gap-2">
                    <HardDrive className="w-4 h-4" /> Calculating Exact KV Cache Memory Consumption
                  </div>
                  <div className="p-3.5 rounded-xl bg-background border border-border font-mono text-xs text-primary overflow-x-auto">
                    {String.raw`\text{Memory}_{KV} = 2 \times n_{\text{layers}} \times n_{\text{heads}} \times d_k \times L_{\text{seq}} \times \text{bytes\_per\_element} \times \text{batch\_size}`}
                  </div>
                  <div className="text-xs text-secondary leading-relaxed">
                    <span className="font-bold text-primary">Concrete Example:</span> A 70-billion parameter model (LLaMA-2-70B: 80 layers, 64 attention heads, $d_k = 128$, running FP16 with 2 bytes per element):
                    <div className="p-2 rounded bg-surface-hover/60 font-mono text-primary my-2">
                      {String.raw`2 \times 80 \times 64 \times 128 \times 4096 \times 2 = 10,737,418,240 \text{ bytes} \approx 10.74 \text{ GB}`}
                    </div>
                    At a sequence length of 4,096 tokens with batch size 1, the KV cache alone demands <strong className="text-primary">10.7 GB of VRAM</strong>!
                    With batch size 8 or a 32k context window, KV cache size explodes to over 100 GB, completely exceeding GPU memory.
                  </div>
                </div>
              </div>

              {/* 4.5 MQA and GQA */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">4.5</span> MQA and Grouped-Query Attention (GQA)
                </h3>
                <p>
                  To conquer the KV cache memory wall, researchers re-architected attention projections:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <span className="text-primary font-mono text-xs font-bold block mb-1">
                      Multi-Head Attention (MHA)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      $H$ Query heads, $H$ Key heads, $H$ Value heads. Full memory overhead. Cache size: $O(H \times d_k)$.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <span className="text-primary font-mono text-xs font-bold block mb-1">
                      Multi-Query Attention (MQA - Shazeer 2019)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      $H$ Query heads, but only <strong className="text-accent">1 shared Key head</strong> and <strong className="text-accent">1 shared Value head</strong>.
                      Cuts KV cache by a factor of $H$, but causes measurable degradation on complex associative tasks.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-accent/40">
                    <span className="text-accent font-mono text-xs font-bold block mb-1">
                      Grouped-Query Attention (GQA - Ainslie et al. 2023)
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Partitions $H$ Query heads into $G$ groups (e.g. 8 groups of 8 Q heads). Each group shares 1 Key and 1 Value head.
                      Used in <strong className="text-primary">LLaMA-3, Mistral, and Gemma</strong>, achieving an 8x reduction in KV cache memory
                      with virtually zero loss in model reasoning capability.
                    </p>
                  </Card>
                </div>
              </div>
            </section>

            {/* ACT 5 */}
            <section id="act-5" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 5
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  The Modern LLM Training Trilogy
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  From Petabyte Web Ingestion to SFT and Direct Preference Optimization (DPO)
                </p>
              </div>

              {/* 5.1 Pretraining */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">5.1</span> Stage 1: Pretraining (99% of Compute Budget)
                </h3>
                <p>
                  Pretraining is the titanic stage where foundation models acquire world knowledge, grammar, reasoning
                  patterns, and code semantics. It accounts for more than 99% of total floating-point operations.
                </p>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-2">
                    <span className="text-accent font-mono font-bold">1. Data Ingestion &amp; Curation Pipeline</span>
                    <p>
                      Modern training corpora (e.g. Common Crawl, FineWeb, RedPajama, Dolma) span 10 to 20 trillion tokens.
                      Raw internet text is noisy and toxic. A production data pipeline executes:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-secondary">
                      <li><strong>Text Extraction &amp; Quality Heuristics:</strong> Discarding documents with low word-to-symbol ratios, excessive repetitive n-grams, or abnormal character length distributions.</li>
                      <li><strong>Deduplication via MinHash LSH:</strong> Locality-Sensitive Hashing clusters billions of documents by Jaccard similarity of shingled 5-grams. Removing duplicated scraper spam prevents memorization and boosts downstream generalizeability.</li>
                      <li><strong>Toxic &amp; PII Scrubbing:</strong> Classifiers filter out personal identifiable information (emails, phone numbers, addresses) and harmful synthetic content.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-2">
                    <span className="text-accent font-mono font-bold">2. Subword Tokenization: BPE &amp; SentencePiece</span>
                    <p>
                      Computers cannot ingest raw Unicode strings directly. Modern tokenizers utilize <strong className="text-primary">Byte-Pair Encoding (BPE)</strong> or
                      <strong className="text-primary"> SentencePiece</strong> to construct a fixed vocabulary of subword units (e.g., 32,000 to 128,000 tokens):
                    </p>
                    <div className="p-2.5 rounded bg-surface-hover/60 font-mono text-primary">
                      "pretraining" \to ["pre", "train", "ing"]
                    </div>
                    <p className="text-secondary">
                      Trade-offs: A small vocabulary (32k in LLaMA-1) saves VRAM in the embedding matrix ({String.raw`$V \times d_{\text{model}}$`}),
                      but requires more tokens to represent non-English languages. A large vocabulary (128k in LLaMA-3) compresses text
                      by 15% to 20%, dramatically speeding up inference throughput on multilingual and coding tokens.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-2">
                    <span className="text-accent font-mono font-bold">3. Objective: Next-Token Cross-Entropy Loss</span>
                    <div className="p-2.5 rounded bg-background border border-border font-mono text-primary text-center">
                      {String.raw`\mathcal{L}_{\text{CE}}(\theta) = -\frac{1}{T} \sum_{t=1}^T \log P_\theta(x_t \mid x_1, \dots, x_{t-1})`}
                    </div>
                    <p className="text-secondary">
                      The model outputs a vector of unnormalized logits {String.raw`$z_t \in \mathbb{R}^V$`}. A softmax produces a categorical probability
                      distribution over the entire vocabulary. Minimizing cross-entropy is mathematically equivalent to minimizing the
                      Kullback-Leibler (KL) divergence between the model's predictive distribution and the empirical data distribution.
                    </p>
                  </div>
                </div>
              </div>

              {/* 5.2 SFT */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">5.2</span> Stage 2: Supervised Fine-Tuning (SFT)
                </h3>
                <p>
                  A pretrained base model is merely an unsupervised text simulator: if given the prompt <em>"Write an essay on photosynthesis"</em>,
                  it might autocomplete with <em>"for a 7th grade science class, due next Friday"</em>. It does not understand that it is
                  an interactive conversational assistant.
                </p>
                <p>
                  <strong className="text-primary">Supervised Fine-Tuning (SFT)</strong> teaches the model conversational formatting,
                  question-answering structures, and role compliance using curated multi-turn dialogue datasets (e.g. 100,000 high-quality conversations):
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary space-y-1">
                  <div className="text-accent">&lt;|im_start|&gt;system</div>
                  <div className="text-secondary pl-4">You are an expert mobile systems engineer. Answer concisely.&lt;|im_end|&gt;</div>
                  <div className="text-accent">&lt;|im_start|&gt;user</div>
                  <div className="text-secondary pl-4">Explain why Hermes AOT bytecode improves cold start time.&lt;|im_end|&gt;</div>
                  <div className="text-accent">&lt;|im_start|&gt;assistant</div>
                  <div className="text-primary pl-4">Hermes compiles JS to bytecode ahead-of-time, eliminating runtime parsing...&lt;|im_end|&gt;</div>
                </div>

                <div className="p-3.5 rounded-xl bg-accent/5 border border-accent/20 text-xs text-secondary leading-relaxed">
                  <strong className="text-primary">Loss Masking during SFT:</strong> During gradient computation, the cross-entropy
                  loss is <strong className="text-accent">masked to zero</strong> for all system and user prompt tokens.
                  Gradients are only computed on the assistant's response tokens. We want the model to learn how to generate
                  answers, not memorize the user queries.
                </div>
              </div>

              {/* 5.3 Alignment: RLHF vs DPO */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">5.3</span> Stage 3: Alignment - RLHF with PPO vs. Direct Preference Optimization (DPO)
                </h3>
                <p>
                  SFT makes the model conversational, but models still hallucinate, produce toxic content, or give evasive answers.
                  The goal of <strong className="text-primary">Alignment</strong> is to enforce Helpfulness, Honesty, and Harmlessness (HHH).
                </p>

                <div className="space-y-4 my-4">
                  {/* RLHF with PPO */}
                  <div className="p-4 rounded-xl bg-surface border border-border space-y-2 text-xs">
                    <span className="text-primary font-mono font-bold block text-sm">
                      1. Reinforcement Learning from Human Feedback (RLHF with PPO)
                    </span>
                    <p className="text-secondary leading-relaxed">
                      Pioneered by Christiano et al. (2017) and popularized in InstructGPT (Ouyang et al. 2022). It operates in three phases:
                    </p>
                    <ol className="list-decimal pl-5 space-y-1.5 text-secondary">
                      <li>Collect pairwise human preference comparisons: given prompt $x$ and two model completions $(y_w, y_l)$, humans label $y_w$ as the preferred winner.</li>
                      <li>
                        Train a continuous <strong className="text-primary">Reward Model $r_\phi(x, y)$</strong> using the Bradley-Terry preference loss:
                        <div className="my-1 font-mono text-primary p-2 bg-background rounded border border-border">
                          {String.raw`\mathcal{L}_{\text{RM}}(\phi) = -\mathbb{E}_{(x, y_w, y_l)}\left[\log \sigma\left(r_\phi(x, y_w) - r_\phi(x, y_l)\right)\right]`}
                        </div>
                      </li>
                      <li>
                        Optimize the policy $\pi_\theta$ using <strong className="text-primary">Proximal Policy Optimization (PPO)</strong> against the reward model,
                        with a KL-divergence penalty to prevent the model from drifting too far from the reference policy {String.raw`$\pi_{\text{ref}}$`}:
                        <div className="my-1 font-mono text-primary p-2 bg-background rounded border border-border">
                          {String.raw`\max_\theta \mathbb{E}_{x \sim \mathcal{D}, y \sim \pi_\theta}\left[r_\phi(x, y) - \beta D_{\text{KL}}\left(\pi_\theta(y \mid x) \parallel \pi_{\text{ref}}(y \mid x)\right)\right]`}
                        </div>
                      </li>
                    </ol>
                    <p className="text-error font-medium mt-2">
                      Engineering Bottleneck: PPO requires maintaining 4 distinct neural networks simultaneously in GPU VRAM:
                      the Actor ({String.raw`$\pi_\theta$`}), the Critic (value network), the Reference Model ({String.raw`$\pi_{\text{ref}}$`}), and the Reward Model ({String.raw`$r_\phi$`}).
                      Training is famously unstable, hyperparameter-sensitive, and prone to reward hacking.
                    </p>
                  </div>

                  {/* DPO */}
                  <div className="p-4 rounded-xl bg-surface border border-accent/40 space-y-2 text-xs">
                    <span className="text-accent font-mono font-bold block text-sm">
                      2. Direct Preference Optimization (DPO - Rafailov et al., 2023)
                    </span>
                    <p className="text-secondary leading-relaxed">
                      Rafael Rafailov, Archit Sharma, Eric Mitchell, Stefano Ermon, Christopher D. Manning, and Chelsea Finn (Stanford)
                      derived a mathematical breakthrough: the optimal policy under the Bradley-Terry reward model has an exact
                      analytical closed-form solution:
                    </p>
                    <div className="p-2.5 rounded bg-background border border-border font-mono text-primary text-center">
                      {String.raw`r(x, y) = \beta \log \frac{\pi_\theta(y \mid x)}{\pi_{\text{ref}}(y \mid x)} + \beta \log Z(x)`}
                    </div>
                    <p className="text-secondary leading-relaxed">
                      Substituting this identity directly into the pairwise Bradley-Terry ranking loss eliminates the reward model completely!
                      The resulting <strong className="text-primary">DPO Objective</strong> optimizes the policy directly:
                    </p>
                    <div className="p-3 rounded bg-background border border-border font-mono text-primary overflow-x-auto text-center font-bold">
                      {String.raw`\mathcal{L}_{\text{DPO}}(\theta) = -\mathbb{E}_{(x, y_w, y_l)}\left[\log \sigma\left(\beta \log \frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log \frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)}\right)\right]`}
                    </div>
                    <p className="text-primary font-medium mt-1">
                      DPO trains like standard supervised fine-tuning in simple minibatches with no reinforcement learning,
                      no Actor-Critic gymnastics, and no extra reward model VRAM overhead. It has become the gold standard
                      alignment protocol in open-weight models worldwide.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ACT 6 */}
            <section id="act-6" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 6 (2024 - 2026)
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Test-Time Compute &amp; System 2 Reasoning
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  Kahneman's Dual Process Theory, OpenAI o1, DeepSeek-R1 Architecture, and Inference-Time Scaling Laws
                </p>
              </div>

              {/* 6.1 Kahneman Dual Process */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">6.1</span> Kahneman's System 1 vs. System 2 in AI
                </h3>
                <p>
                  In 2011, psychologist Daniel Kahneman published <em>"Thinking, Fast and Slow"</em>, outlining two modes of human thought:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <span className="text-primary font-mono text-xs font-bold block mb-1">
                      System 1: Fast, Intuitive, Subconscious
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Instantaneous pattern matching: 2 + 2 = 4, recognizing a familiar face, or completing lyrics.
                      Traditional LLMs (GPT-4, LLaMA-3) operate purely as System 1 machines: they spend the exact same
                      number of FLOPs on token 1 whether answering <em>"What is the capital of France?"</em> or solving a complex IMO Olympiad geometry proof.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-accent/40">
                    <span className="text-accent font-mono text-xs font-bold block mb-1">
                      System 2: Slow, Deliberate, Logical
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Calculating 17 x 29, debugging a race condition in C++, or planning chess moves 8 turns ahead.
                      Requires allocating working memory, exploring candidate hypothesis trees, backtracking on dead ends,
                      and verifying interim conclusions before speaking.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 6.2 The Reasoning Shift: o1 & DeepSeek-R1 */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">6.2</span> The Frontier Reasoning Paradigm: OpenAI o1 &amp; DeepSeek-R1
                </h3>
                <p>
                  Between late 2024 and early 2025, frontier AI shifted from pure pretraining scale to <strong className="text-primary">Test-Time Compute Scaling</strong>,
                  inaugurated by OpenAI's o1/o3 series and open-sourced to the world by <strong className="text-accent">DeepSeek-R1</strong>.
                </p>
                <p>
                  In traditional Chain-of-Thought (CoT), models were fed human-curated step-by-step examples.
                  DeepSeek-R1 proved that reasoning capabilities can emerge through <strong className="text-primary">Pure Large-Scale Reinforcement Learning</strong> without
                  a single human demonstration (DeepSeek-R1-Zero):
                </p>

                {/* DeepSeek R1 Mechanics Card */}
                <div className="p-5 rounded-2xl bg-surface border border-border shadow-surface space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-accent font-bold flex items-center gap-2">
                    <Brain className="w-4 h-4" /> The DeepSeek-R1 Reinforcement Learning Mechanics
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-xs text-secondary leading-relaxed">
                    <li>
                      <strong className="text-primary">Verifiable Outcome Rewards:</strong> Instead of training a noisy human neural reward model,
                      reinforcement learning is applied to domains with deterministic ground truths:
                      <ul className="list-circle pl-5 mt-1 space-y-1">
                        <li><strong>Mathematics:</strong> Exact symbolic answers checked against SymPy / Lean proofs.</li>
                        <li><strong>Software Engineering:</strong> Generated code executed against automated compiler suites and unit tests (pass/fail).</li>
                        <li><strong>Format Consistency:</strong> Strict rewards enforcing reasoning tokens enclosed inside <code className="text-accent font-mono">&lt;think&gt; ... &lt;/think&gt;</code> tags.</li>
                      </ul>
                    </li>
                    <li>
                      <strong className="text-primary">Group Relative Policy Optimization (GRPO):</strong> Unlike standard PPO which requires an expensive Critic network
                      in VRAM, GRPO samples a group of candidate outputs {String.raw`$\{o_1, o_2, \dots, o_G\}$`} for the same prompt, computes their mean reward,
                      and normalizes advantages relative to the group:
                      <div className="my-1.5 p-2 rounded bg-background font-mono text-primary text-center">
                        {String.raw`A_i = \frac{r_i - \text{mean}(\mathbf{r})}{\text{std}(\mathbf{r})}`}
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 6.3 Emergent Self-Correction */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">6.3</span> Emergent Behaviors: Autonomous Backtracking &amp; Self-Correction
                </h3>
                <p>
                  When incentivized purely by verifiable outcome rewards over thousands of RL iterations, something extraordinary
                  occurred: the model spontaneously developed human-like cognitive strategies:
                </p>
                <div className="p-4 rounded-xl bg-surface border border-accent/30 font-mono text-xs text-secondary space-y-2">
                  <div className="text-accent font-bold"># Excerpt from DeepSeek-R1 Raw Thinking Trace</div>
                  <div className="text-primary">&lt;think&gt;</div>
                  <div>{String.raw`To find the integral of \int x \ln(x) dx, let me apply integration by parts.`}</div>
                  <div>{String.raw`Let u = \ln(x), dv = x dx. Then du = (1/x) dx, v = x^2 / 2.`}</div>
                  <div>{String.raw`So the integral is (x^2 / 2)\ln(x) - \int (x^2 / 2)(1/x) dx = (x^2 / 2)\ln(x) - (x^2 / 4) + C.`}</div>
                  <div className="text-accent font-bold">Wait, let me double-check this step by differentiating back!</div>
                  <div>{String.raw`Derivative: (x \ln(x) + x/2) - x/2 = x \ln(x).`}</div>
                  <div>Yes! The derivative matches the integrand perfectly. My previous concern was unfounded.</div>
                  <div className="text-accent font-bold">&lt;/think&gt;</div>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  The model was never instructed to say <em>"Wait, let me double-check"</em>. It discovered that spending tokens
                  to reflect, re-derive, and verify hypotheses maximized its probability of passing the compiler or math validator,
                  earning higher RL rewards.
                </p>
              </div>

              {/* 6.4 Inference-Time Scaling Laws */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">6.4</span> Inference-Time Scaling Laws
                </h3>
                <p>
                  Until 2024, if an engineer wanted higher accuracy, they were forced to train a larger model (175B $\to$ 405B).
                  The reasoning revolution introduced a second dimension of compute scaling: <strong className="text-primary">Test-Time Compute</strong>.
                </p>
                <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-2">
                  <p>
                    By spending more FLOPs during inference (generating 5,000 hidden reasoning tokens, conducting Monte Carlo Tree Search,
                    or running Best-of-N candidate rollouts filtered by Process Reward Models), a smaller, efficient model
                    can decisively surpass a massive 400B parameter model operating in one-shot System 1 mode.
                  </p>
                  <p className="text-primary font-medium">
                    Compute can now be dynamically budgeted based on problem difficulty: spend 50 tokens on simple chit-chat,
                    and 10,000 tokens on a high-stakes algorithmic optimization or cryptographic verification.
                  </p>
                </div>
              </div>
            </section>

            {/* ACT 7 */}
            <section id="act-7" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 7
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Edge AI &amp; Mobile Devices
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  A Mobile Systems Engineer's Guide: Quantization (AWQ/GPTQ), ExecuTorch, CoreML, and React Native JSI
                </p>
              </div>

              {/* 7.1 Why Mobile AI Matters */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">7.1</span> Why Edge AI is the Ultimate Frontier for Mobile Engineers
                </h3>
                <p>
                  While data centers train 1,000-GPU foundation models, the majority of human interaction occurs on smartphones.
                  Relying purely on cloud inference APIs (calling remote endpoints over cellular data) introduces fatal product bottlenecks:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-accent" /> 1. Zero Latency (Time to First Token)
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Eliminates DNS lookup, TCP/TLS handshakes, and cellular radio latency (saving 200ms - 800ms of round-trip time).
                      Inference begins the exact millisecond the user touches the screen.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-accent" /> 2. Zero Cloud Inference Cost
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Serving 5 million daily active users with cloud LLMs costs tens of thousands of dollars per month in token API billing.
                      On-device SLMs leverage the user's local NPU/GPU at <strong className="text-accent">$0 marginal server cost</strong>.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-accent" /> 3. 100% Offline Capability
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Maintains full operational functionality in airplane mode, remote transit tunnels, deep hospital basements,
                      and emergency disaster zones with zero internet connectivity.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1 flex items-center gap-1.5">
                      <Network className="w-3.5 h-3.5 text-accent" /> 4. Cryptographic Privacy &amp; Compliance
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Sensitive biometric, health, legal, and financial data never leaves the mobile device's secure enclave.
                      Bypasses GDPR, HIPAA, and CCPA cloud transmission liabilities entirely.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 7.2 Model Compression & Quantization */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">7.2</span> Model Compression: Quantization (PTQ vs. QAT, AWQ, GPTQ)
                </h3>
                <p>
                  Foundation models are trained in FP16 (16-bit floating point, 2 bytes per weight) or BF16. A compact 3-billion parameter
                  model in FP16 requires <strong className="text-primary">6 GB of storage and RAM</strong>: far too heavy for budget smartphones.
                  We compress models using <strong className="text-primary">Quantization</strong>:
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary space-y-2">
                  <div className="text-secondary"># Linear Uniform Affine Quantization Mapping (FP16 -&gt; INT4)</div>
                  <div>{String.raw`X_{\text{quant}} = \text{clamp}\left(\left\lfloor \frac{X}{S} \right\rceil + Z, -2^{b-1}, 2^{b-1}-1\right), \quad \text{where } S = \frac{X_{\text{max}} - X_{\text{min}}}{2^b - 1}`}</div>
                </div>

                <div className="space-y-3 my-4">
                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">PTQ vs. QAT</span>
                    <p className="text-secondary">
                      <strong className="text-primary">Post-Training Quantization (PTQ):</strong> Takes an existing trained FP16 checkpoint and converts weights
                      directly to 8-bit or 4-bit integers using a calibration dataset. Fast (minutes to hours), but can cause minor accuracy loss.
                      <br />
                      <strong className="text-primary">Quantization-Aware Training (QAT):</strong> Models quantization noise during fine-tuning using
                      straight-through estimators (STE), allowing weights to adapt to integer rounding and preserving near-100% FP16 accuracy.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">Advanced 4-bit Algorithms: AWQ &amp; GPTQ</span>
                    <p className="text-secondary">
                      <strong className="text-primary">AWQ (Activation-aware Weight Quantization):</strong> Lin et al. (2023) discovered that not all weights are equal.
                      By observing which weights correspond to large activation outliers (the top 1% salient weights), AWQ protects those crucial
                      channels in higher precision while aggressively quantizing the remaining 99% to 4 bits with near-zero perplexity loss.
                      <br />
                      <strong className="text-primary">GPTQ:</strong> Uses second-order Taylor expansions (the Hessian matrix of activations) to greedily
                      quantize weights column by column while dynamically adjusting remaining weights to cancel out quantization error.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-accent/30 text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">Dynamic LoRA Adapters on Edge</span>
                    <p className="text-secondary">
                      Instead of fine-tuning full model weights, <strong className="text-primary">LoRA (Low-Rank Adaptation)</strong> decomposes weight updates:
                      {String.raw`$\Delta W = B \cdot A$, where $B \in \mathbb{R}^{d \times r}$ and $A \in \mathbb{R}^{r \times k}$ with rank $r \ll d$.`}
                      On mobile, a single 4-bit base model (e.g., Llama-3.2-3B taking 1.8 GB RAM) can be kept static in memory, while multiple specialized
                      LoRA adapters (medical triage, legal summary, code generation, only 20 MB each) are dynamically swapped in RAM in under 5 milliseconds.
                    </p>
                  </div>
                </div>
              </div>

              {/* 7.3 Mobile Runtimes */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">7.3</span> Mobile Runtimes &amp; Hardware Acceleration
                </h3>
                <p>
                  To run a 4-bit quantized model smoothly on mobile, software must interface directly with the device's
                  silicon (ARM NEON vector registers, Apple Neural Engine, Qualcomm Hexagon NPU). Key runtimes:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1">
                      1. ExecuTorch (Meta)
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      PyTorch's official C++ mobile runtime designed from scratch to replace legacy PyTorch Mobile.
                      Ultra-lean binary footprint (~200 KB core). Direct delegates for Apple Metal Performance Shaders (MPS),
                      Android NNAPI, and Qualcomm Hexagon NPU.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1">
                      2. llama.cpp &amp; MLC-LLM
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Georgi Gerganov's pure C/C++ engine utilizing the GGUF file format. Zero external dependencies, hand-tuned
                      ARM NEON SIMD intrinsics, and direct Apple Metal compute shaders. The dominant open runtime for local edge inference.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1">
                      3. Apple MLX &amp; CoreML
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Engineered specifically for Apple Silicon's Unified Memory Architecture (UMA). Enables zero-copy memory sharing
                      between CPU and GPU, eliminating redundant tensor copying across mobile bus lines.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <div className="text-primary font-mono text-xs font-bold mb-1">
                      4. Google MediaPipe / LiteRT
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      Google's on-device framework (formerly TensorFlow Lite) optimized for Gemma and Gemini Nano, utilizing Android
                      GPU and NPU hardware delegates with minimal battery thermal footprint.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 7.4 React Native JSI */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">7.4</span> Streaming Local SLMs in React Native via JSI C++ Bridges
                </h3>
                <p>
                  In a production mobile architecture, how does an on-device C++ engine like ExecuTorch or llama.cpp stream tokens
                  smoothly into a React Native user interface without dropping frames?
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border space-y-3 text-xs">
                  <span className="text-accent font-mono font-bold block text-sm">
                    The Modern C++ JSI Architecture vs. Legacy Bridge
                  </span>
                  <p className="text-secondary leading-relaxed">
                    The legacy React Native Bridge used asynchronous JSON serialization over a string queue. If an SLM generates
                    30 tokens per second, serializing 30 JSON payloads over the old bridge caused massive UI stutter, thread contention,
                    and frame drops.
                  </p>
                  <p className="text-secondary leading-relaxed">
                    Under React Native's New Architecture, we bind the C++ engine directly to Hermes using <strong className="text-primary">JSI (JavaScript Interface)</strong>:
                  </p>
                  <ol className="list-decimal pl-5 space-y-1.5 text-secondary">
                    <li>The JS runtime holds a direct pointer to a C++ HostObject wrapping the model context.</li>
                    <li>Token generation runs on a dedicated native background thread (avoiding the Main UI thread and JS thread).</li>
                    <li>As each token is emitted from C++, a JSI callback or Reanimated Shared Value is updated directly in Hermes memory, bypassing serialization completely.</li>
                    <li>Result: locked 60fps streaming typography with sub-30ms Time to First Token.</li>
                  </ol>
                </div>

                <div className="p-4 rounded-xl bg-surface/50 border border-error/30 text-xs text-secondary leading-relaxed">
                  <span className="font-bold text-error font-mono block mb-1">Crucial Mobile Memory Warning (Jetsam / OOM):</span>
                  On iOS, the operating system kernel enforces strict memory limits (Jetsam). If an app exceeds ~2.0 GB - 2.5 GB of RAM
                  on a standard iPhone, the OS will instantly kill the process with an Out-Of-Memory (OOM) crash without warning.
                  Production mobile LLM engines must utilize <code className="text-accent bg-surface px-1 py-0.5 rounded font-mono">mmap()</code> (memory mapping)
                  so the OS kernel can page model weights into memory on-demand directly from flash storage without filling resident physical RAM.
                </div>
              </div>

              {/* 7.5 Fast Cloud Inference: Groq LPU vs. Google Gemini vs. On-Device SLMs */}
              <div className="space-y-6 pt-6 border-t border-border/60">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">7.5</span> Production Mobile LLM Architecture: Groq LPU, Google Gemini &amp; Native Streaming
                </h3>
                <p className="leading-relaxed">
                  When building real-world consumer apps (such as <strong className="text-primary">AI Icebreaker</strong> or <strong className="text-primary">Trivia Quest AI</strong>), mobile engineers must make a critical architectural decision: <strong className="text-primary">On-Device Local SLMs</strong> vs. <strong className="text-primary">Ultra-Low-Latency Cloud Inference (Groq)</strong> vs. <strong className="text-primary">Frontier Multimodal Engines (Google Gemini)</strong>.
                </p>

                {/* Groq LPU vs GPU Architecture */}
                <div className="p-5 rounded-2xl bg-surface border border-border space-y-4">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-accent" />
                    <h4 className="font-bold text-base text-primary font-mono">
                      1. Groq LPU (Language Processing Unit) vs. Traditional GPUs
                    </h4>
                  </div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Why do standard NVIDIA H100 GPUs generate 40-70 tokens per second for a single mobile user, while Groq achieves <strong className="text-accent font-bold">500 to 1,000 tokens per second</strong> on Llama 3.1?
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-3.5 rounded-xl bg-background border border-border space-y-2">
                      <span className="font-bold text-primary block font-mono">Traditional GPU (NVIDIA H100)</span>
                      <p className="text-secondary leading-relaxed">
                        GPUs are massively parallel SIMD (Single Instruction, Multiple Data) architectures optimized for batch compute. In autoregressive token generation with batch size = 1 (a single mobile user chatting), compute units sit idle waiting for memory retrieval. The GPU is severely bottlenecked by <strong className="text-primary">HBM (High Bandwidth Memory) DRAM latency</strong>.
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-background border border-accent/30 space-y-2">
                      <span className="font-bold text-accent block font-mono">Groq LPU (Tensor Streaming Processor)</span>
                      <p className="text-secondary leading-relaxed">
                        Groq replaced external DRAM entirely with <strong className="text-accent">230MB of on-chip ultra-fast SRAM</strong> per chip, delivering <strong className="text-primary">80 TB/s on-chip bandwidth</strong>. Groq operates with no dynamic branch prediction or cache misses: the compiler schedules every tensor instruction down to the exact nanosecond. The result is instantaneous, sub-100ms Time-To-First-Token (TTFT) and human-reading-speed token streams.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Google Gemini Architecture */}
                <div className="p-5 rounded-2xl bg-surface border border-border space-y-4">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-purple-400" />
                    <h4 className="font-bold text-base text-primary font-mono">
                      2. Google Gemini: Native Multimodal Architecture &amp; Long Context
                    </h4>
                  </div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Unlike older LLMs that bolted separate vision encoders (like CLIP) onto text decoders, <strong className="text-primary">Google Gemini</strong> was pre-trained from day one across interleaved text, audio, images, and video natively.
                  </p>
                  <ul className="text-xs text-secondary space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">▸</span>
                      <span><strong className="text-primary">Native Multimodal Tokens:</strong> Audio waveforms and image patches are tokenized directly into the shared latent representation space, allowing fine-grained visual question answering and audio tonality comprehension without translation stages.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">▸</span>
                      <span><strong className="text-primary">1M - 2M Token Context Windows:</strong> Enabled through sparse attention variants and hierarchical KV caching, allowing full user history, long transcripts, and document archives to be passed in-context without loss of recall (100% accuracy in Needle-In-A-Haystack benchmarks).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400 mt-0.5">▸</span>
                      <span><strong className="text-primary">Gemini 1.5 Flash vs. Pro:</strong> Flash utilizes a lightweight Mixture-of-Experts (MoE) architecture where only a sparse subset of parameters activate per token, achieving high speed at fractional cloud cost, making it ideal for mobile trivia and icebreaker card generation.</span>
                    </li>
                  </ul>
                </div>

                {/* Mobile AI Comparison Matrix */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border border-border rounded-xl overflow-hidden text-left">
                    <thead className="bg-surface font-mono uppercase text-[10px] text-secondary">
                      <tr>
                        <th className="p-3 border-b border-border">Engine</th>
                        <th className="p-3 border-b border-border">Latency (TTFT)</th>
                        <th className="p-3 border-b border-border">Cost / 1M Tokens</th>
                        <th className="p-3 border-b border-border">Offline?</th>
                        <th className="p-3 border-b border-border">Best Mobile Use Case</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-secondary">
                      <tr className="hover:bg-surface/30">
                        <td className="p-3 font-mono font-bold text-accent">Groq (Llama 3.1 70B)</td>
                        <td className="p-3">&lt; 120ms (800 tok/s)</td>
                        <td className="p-3">$0.59 - $0.79</td>
                        <td className="p-3 text-rose-400">No (Cloud)</td>
                        <td className="p-3 text-primary">Real-time conversational follow-ups, instantaneous game interactions</td>
                      </tr>
                      <tr className="hover:bg-surface/30">
                        <td className="p-3 font-mono font-bold text-purple-400">Google Gemini 1.5 Flash</td>
                        <td className="p-3">~ 350ms (150 tok/s)</td>
                        <td className="p-3">$0.075 - $0.30</td>
                        <td className="p-3 text-rose-400">No (Cloud)</td>
                        <td className="p-3 text-primary">Large-batch quiz generation, multimodal image/voice inputs, cheap scale</td>
                      </tr>
                      <tr className="hover:bg-surface/30">
                        <td className="p-3 font-mono font-bold text-emerald-400">ExecuTorch / llama.cpp</td>
                        <td className="p-3">~ 50ms (30 tok/s)</td>
                        <td className="p-3 font-bold text-emerald-400">$0.00 (Zero API cost)</td>
                        <td className="p-3 text-emerald-400 font-bold">Yes (100% Local)</td>
                        <td className="p-3 text-primary">Offline privacy, personal notes summarization, zero cloud bills</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Production React Native Integration Architecture */}
                <div className="p-5 rounded-2xl bg-surface border border-border space-y-4">
                  <h4 className="font-bold text-base text-primary font-mono flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-accent" />
                    3. Production React Native LLM Integration: Streaming, Zod &amp; Fallbacks
                  </h4>
                  <p className="text-xs text-secondary leading-relaxed">
                    Below is the battle-tested architecture pattern used in production for streaming AI responses, validating structured outputs with Zod, and gracefully falling back during rate limits (HTTP 429):
                  </p>
                  <pre className="p-4 rounded-xl bg-black/60 border border-border text-emerald-300 text-xs font-mono overflow-x-auto leading-relaxed">
                    <code>{`// Production Mobile LLM Streaming Client with Structured Output & Dual Fallback
import { z } from "zod";

// 1. Strict Schema for Quiz / Icebreaker Generation
export const QuizQuestionSchema = z.object({
  category: z.string(),
  question: z.string().min(10),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().min(0).max(3),
  explanation: z.string(),
});

// 2. Dual-Engine LLM Client: Groq Fast-Path -> Gemini Fallback -> Offline Cache
export async function generateQuestionWithFallback(topic, userLanguage = "en") {
  const prompt = \`Generate 1 challenging trivia question about "\${topic}". Output language: \${userLanguage}.\`;

  try {
    // Primary Tier: Groq LPU (Sub-second speed)
    return await callGroqLPU(prompt);
  } catch (error) {
    console.warn("Groq inference failed or rate-limited. Falling back to Gemini 1.5 Flash...", error);
    try {
      // Secondary Tier: Google Gemini 1.5 Flash (Resilient cloud backup)
      return await callGeminiFlash(prompt);
    } catch (geminiError) {
      console.error("All cloud LLM tiers exhausted. Serving cached offline question pool.", geminiError);
      return getLocalOfflineFallbackQuestion(topic);
    }
  }
}

// 3. Groq API Call with Structured JSON Output
async function callGroqLPU(prompt) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": \`Bearer \${process.env.GROQ_API_KEY}\`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-70b-versatile",
      messages: [
        { role: "system", content: "You are an expert trivia engine. Respond strictly in valid JSON matching the schema." },
        { role: "user", content: prompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 400,
    }),
  });

  if (!res.ok) throw new Error(\`Groq HTTP \${res.status}: \${await res.text()}\`);
  const data = await res.json();
  const parsed = JSON.parse(data.choices[0].message.content);
  return QuizQuestionSchema.parse(parsed); // Runtime validation guarantee
}`}</code>
                  </pre>
                </div>
              </div>
            </section>

            {/* ACT 8 */}
            <section id="act-8" className="scroll-mt-28 space-y-8 pt-10 border-t border-border">
              <div>
                <Badge variant="outline" className="border-border text-xs font-mono text-accent mb-2">
                  Act 8
                </Badge>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                  Autonomous Agents &amp; Tool Use
                </h2>
                <p className="text-xs font-mono text-secondary mt-1">
                  The ReAct Framework, Function Calling Schemas, Multi-Agent Orchestration, and Production RAG
                </p>
              </div>

              {/* 8.1 ReAct Framework */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">8.1</span> The ReAct Framework (Yao et al., 2022)
                </h3>
                <p>
                  Large Language Models alone are isolated predictors: they cannot check current exchange rates, query a SQL database,
                  or inspect a local git repository. In 2022, Shunyu Yao et al. (Princeton &amp; Google Brain) introduced
                  <strong className="text-primary"> ReAct (Reason + Act)</strong>:
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary space-y-2">
                  <div className="text-accent font-bold"># The ReAct Execution Cycle</div>
                  <div>Thought t: The user wants to know AAPL stock price. I must check my tools.</div>
                  <div className="text-primary font-bold">{String.raw`Action t: get_stock_quote({"ticker": "AAPL"})`}</div>
                  <div className="text-secondary">&lt;model pauses generation, host environment executes tool&gt;</div>
                  <div className="text-accent">{String.raw`Observation t: {"price": 232.50, "currency": "USD"}`}</div>
                  <div>Thought t+1: I have received the price. Now I can formulate the final answer.</div>
                  <div className="text-primary font-bold">Action t+1: finish("Apple (AAPL) is currently trading at $232.50 USD.")</div>
                </div>

                <p className="text-xs text-secondary leading-relaxed">
                  By interleaving reasoning traces (<strong className="text-primary">Thought</strong>) with external interface calls
                  (<strong className="text-primary">Action</strong>) and real-world feedback (<strong className="text-primary">Observation</strong>),
                  the model overcomes the hallucination and temporal staleness barrier.
                </p>
              </div>

              {/* 8.2 Function Calling & Grammar Sampling */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">8.2</span> Function Calling &amp; Constrained Grammar Decoding
                </h3>
                <p>
                  In production systems, tools are defined via standard <strong className="text-primary">JSON Schema</strong> specifications
                  passed to the model:
                </p>

                <div className="p-4 rounded-xl bg-surface border border-border font-mono text-xs text-primary overflow-x-auto">
{`{
  "name": "query_database",
  "description": "Executes a parameterized SQL query against the SQLite telemetry database",
  "parameters": {
    "type": "object",
    "properties": {
      "query": { "type": "string", "description": "Valid SQL query" },
      "limit": { "type": "integer", "default": 20 }
    },
    "required": ["query"]
  }
}`}
                </div>

                <div className="p-4 rounded-xl bg-surface border border-accent/30 text-xs leading-relaxed space-y-2">
                  <span className="font-mono text-accent font-bold">Constrained Decoding (Grammar-Based Sampling):</span>
                  <p className="text-secondary">
                    How do we ensure the model never emits invalid JSON syntax that breaks our backend parser?
                    Modern inference engines utilize <strong className="text-primary">Grammar-Based Logit Masking</strong>.
                    At every single token generation step, a deterministic pushdown automaton (derived from the JSON schema)
                    inspects the generated string. All tokens in the vocabulary that would cause a JSON syntax violation
                    have their logits masked to $-\infty$. The model is physically prohibited from emitting a syntax error.
                  </p>
                </div>
              </div>

              {/* 8.3 Multi-Agent Systems */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">8.3</span> Multi-Agent Architectures: Planner, Executor, Critic
                </h3>
                <p>
                  For complex tasks (e.g. refactoring an entire codebase or compiling a quarterly market report), a single agent
                  loop often derails. Frontier systems deploy <strong className="text-primary">Multi-Agent Orchestration</strong>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-4">
                  <Card className="p-4 bg-surface border-border">
                    <span className="text-accent font-mono text-xs font-bold block mb-1">
                      1. The Planner Agent
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Deconstructs a high-level user goal into a Directed Acyclic Graph (DAG) of discrete, verifiable subtasks.
                      Does not touch external tools directly; focuses purely on strategic breakdown.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <span className="text-primary font-mono text-xs font-bold block mb-1">
                      2. The Executor Agents
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Specialized workers equipped with targeted tools: Code Writer, Database Inspector, Terminal Runner.
                      Executes individual subtasks in parallel sandboxed environments.
                    </p>
                  </Card>

                  <Card className="p-4 bg-surface border-border">
                    <span className="text-error font-mono text-xs font-bold block mb-1">
                      3. The Critic / Evaluator Agent
                    </span>
                    <p className="text-xs text-secondary leading-relaxed">
                      Audits the executor's output against strict unit tests, lint rules, and safety criteria.
                      If tests fail, routes structured error diffs back to the Executor for automated self-healing.
                    </p>
                  </Card>
                </div>
              </div>

              {/* 8.4 RAG Architecture */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <span className="text-accent font-mono text-sm">8.4</span> Retrieval-Augmented Generation (RAG) Deep Dive
                </h3>
                <p>
                  When models need access to proprietary, private, or real-time documentation, we deploy
                  <strong className="text-primary"> Retrieval-Augmented Generation (RAG)</strong>. A production RAG pipeline
                  executes four interconnected mathematical phases:
                </p>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">1. Chunking Strategies</span>
                    <p className="text-secondary">
                      Documents are partitioned into chunks. Fixed-size chunking (e.g. 500 tokens with 50-token overlap) is common,
                      but production systems utilize <strong className="text-primary">Hierarchical Parent-Child Chunking</strong>:
                      small chunks (128 tokens) are used for precise vector search, but when a match occurs, the larger parent section
                      (1024 tokens) is injected into the LLM context to preserve semantic continuity.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">2. Dense Vector Embeddings &amp; Cosine Similarity</span>
                    <p className="text-secondary">
                      Bi-encoder embedding models (e.g. OpenAI text-embedding-3, nomic-embed) project queries and text chunks
                      into a continuous dense vector space ({String.raw`$\mathbb{R}^{1536}$`}). Similarity is computed via Cosine Similarity:
                    </p>
                    <div className="p-2 rounded bg-background border border-border font-mono text-primary text-center">
                      {String.raw`\text{CosineSimilarity}(\mathbf{u}, \mathbf{v}) = \frac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\|_2 \|\mathbf{v}\|_2}`}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-border text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">3. Hybrid Search &amp; Reciprocal Rank Fusion (RRF)</span>
                    <p className="text-secondary">
                      Dense vector search excels at conceptual synonyms, but fails miserably at exact keyword lookups (SKUs, error codes, variable names).
                      Production systems combine Dense Vector Search with Sparse BM25 keyword search using <strong className="text-primary">Reciprocal Rank Fusion (RRF)</strong>:
                    </p>
                    <div className="p-2 rounded bg-background border border-border font-mono text-primary text-center">
                      {String.raw`\text{RRF\_Score}(d \in D) = \sum_{m \in M} \frac{1}{k + r_m(d)}, \quad \text{where } k \approx 60`}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-surface border border-accent/40 text-xs leading-relaxed space-y-1.5">
                    <span className="font-mono text-accent font-bold">4. Cross-Encoder Re-Ranking</span>
                    <p className="text-secondary">
                      The top 25 candidates from hybrid search are passed to a computationally heavy <strong className="text-primary">Cross-Encoder (Re-ranker)</strong>.
                      Unlike bi-encoders which embed query and document separately, a cross-encoder passes the query and document together
                      through full all-to-all attention layers, scoring relevance with high precision and pruning false positives before
                      context injection.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* EPILOGUE */}
            <section id="epilogue" className="scroll-mt-28 space-y-6 pt-10 border-t border-border">
              <Badge variant="outline" className="border-border text-xs font-mono">
                Synthesis &amp; Roadmap
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
                Epilogue: How a Builder Wins
              </h2>
              <p className="text-base leading-relaxed">
                In 1950, Alan Turing wondered whether a machine could think. In 1969, Minsky and Papert proved that
                a single neuron could not calculate an XOR gate. In 2012, AlexNet ignited the deep learning spark on two
                gaming GPUs. In 2017, the Transformer unlocked infinite parallel attention. Today, autonomous reasoning
                models diagnose medical records, verify cryptographic math proofs, and run locally on mobile silicon.
              </p>
              <p>
                As an engineer in the frontier intelligence era, you do not need a billion-dollar supercomputing cluster
                to build transformative systems. Foundation models are becoming an accessible, commoditized utility layer,
                similar to relational databases or cloud electricity.
              </p>
              
              <div className="p-6 rounded-2xl bg-accent/5 border border-accent/30 text-primary space-y-3 my-6">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-accent uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" /> The Winning Mental Model
                </div>
                <p className="text-sm text-secondary leading-relaxed font-sans">
                  The greatest economic and engineering value will not be captured by those who merely build prompt wrappers,
                  nor by those who burn millions pretraining redundant base models from scratch.
                  <br /><br />
                  The winners will be the <strong className="text-primary">Systems Builders</strong>: engineers who deeply
                  understand the physics of memory bandwidth, the nuances of post-training alignment, the mechanics of
                  test-time reasoning, and how to orchestrate local edge SLMs with deterministic native architecture to solve
                  real-world human problems.
                </p>
                <div className="pt-2 text-xs font-mono text-accent italic">
                  "The future belongs not to those who fear the machine, but to those who learn to conduct the orchestra."
                </div>
              </div>
            </section>

          </article>
        </div>
      </div>

      {/* Footer Back Link */}
      <footer className="max-w-6xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
        <Link href="/prep">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Dashboard
          </Button>
        </Link>
        <Link href="/prep/reading/technical-qa">
          <Button variant="primary" size="sm">
            Next: Technical Q&amp;A Playbook <ArrowLeft className="w-4 h-4 ml-1.5 rotate-180" />
          </Button>
        </Link>
      </footer>
    </div>
  );
}
