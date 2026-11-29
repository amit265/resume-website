import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Sparkles } from "lucide-react";
import { SiteNav } from "../../../../components/site-nav";
import { Card } from "../../../../components/ui/card";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";

export const metadata = {
  title: "The AI Odyssey: From First Principles to Frontier Intelligence",
  robots: { index: false, follow: false },
};

export default function AIHandbookPage() {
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
            <Sparkles className="w-3 h-3 mr-1 inline" /> Private Reading Vault
          </Badge>
          <span className="text-secondary text-xs font-mono">Bedtime Study Guide</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          The AI Odyssey: <span className="text-accent">From First Principles to Frontier Intelligence</span>
        </h1>
        <p className="text-secondary text-base leading-relaxed">
          A comprehensive bedtime reading guide for engineers, thinkers, and builders. Tracing the evolution from Alan Turing and early perceptrons, through the AI winters, the 2017 Transformer breakthrough, modern reasoning models (o1, DeepSeek-R1), on-device Edge AI, and autonomous agent architectures.
        </p>
      </header>

      {/* Main Content Article */}
      <article className="max-w-4xl mx-auto px-6 py-12 prose dark:prose-invert prose-slate space-y-16 text-secondary leading-relaxed">
        
        {/* Prologue */}
        <section className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            Prologue: The Mystery of the Next Token
          </h2>
          <p>
            In 1950, a mathematician named Alan Turing sat down and asked a question so simple it sounded like philosophy: <em className="text-primary font-serif">"Can machines think?"</em>
          </p>
          <p>
            For the next seventy years, humanity tried to make machines think by feeding them rules. If an animal has feathers, it is a bird. If a symptom is fever, prescribe aspirin. If a player moves a chess pawn to E4, respond with E5. We built colossal cathedrals of <code className="text-accent bg-surface px-1.5 py-0.5 rounded">if/else</code> statements. And for seventy years, computers remained utterly brittle—brilliant at calculating trajectories to Mars, but baffled by the image of a handwritten digit <code className="text-accent bg-surface px-1.5 py-0.5 rounded">3</code> or the tone of a sarcastic joke.
          </p>
          <p>
            Then, around 2017, something shifted. We stopped trying to teach computers <em>rules</em>. Instead, we taught them how to <strong>learn statistical associations at astronomical scale</strong>. Today, when an artificial intelligence drafts a legal contract, writes a React Native mobile app, or diagnoses a rare radiographic fracture, it is fundamentally doing one thing: <strong className="text-primary">predicting the next token in a sequence</strong>.
          </p>
        </section>

        {/* Act I */}
        <section className="space-y-4 pt-8 border-t border-border">
          <Badge variant="outline" className="border-border text-xs font-mono">Act I</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            The Genesis &amp; The AI Winters (1950 – 2011)
          </h2>
          <h3 className="text-xl font-bold text-primary mt-6">1. Symbolic AI vs. Connectionism</h3>
          <p>Early computer scientists split into two warring camps:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-primary">Symbolic AI (GOFAI):</strong> Believed intelligence is logic. If you write down enough formal rules about the world in a database, the computer will reason. Result: Expert systems in the 1980s that required thousands of manual rules. The moment real life showed up with messy contradictions, the system broke.
            </li>
            <li>
              <strong className="text-primary">Connectionism (Neural Networks):</strong> Believed intelligence is biological. Don't program rules; simulate neurons. Let simple mathematical nodes connect in networks and learn weights through trial and error, just like the human brain.
            </li>
          </ul>

          <h3 className="text-xl font-bold text-primary mt-6">2. The Perceptron &amp; The First Winter (1957 – 1974)</h3>
          <p>
            In 1957, Frank Rosenblatt created the <strong>Perceptron</strong>—a single artificial neuron that multiplied inputs by weights, added them together, and triggered an output if the sum crossed a threshold. But in 1969, Marvin Minsky and Seymour Papert proved that a single-layer perceptron could not even solve a basic <strong>XOR (exclusive-OR)</strong> logic gate. Funding evaporated overnight. The first <strong>AI Winter</strong> arrived.
          </p>

          <h3 className="text-xl font-bold text-primary mt-6">3. Backpropagation &amp; The Second Winter</h3>
          <p>
            In 1986, Geoffrey Hinton, David Rumelhart, and Ronald Williams popularized <strong>Backpropagation</strong>. If you stack neurons into multiple layers (Deep Neural Networks), they <em>can</em> solve XOR and nonlinear problems using Gradient Descent. Yet a second AI winter settled in because 1990s computers were too slow, and there wasn't enough digital data to feed the networks.
          </p>
        </section>

        {/* Act II */}
        <section className="space-y-4 pt-8 border-t border-border">
          <Badge variant="outline" className="border-border text-xs font-mono">Act II</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            The Deep Learning Renaissance (2012 – 2016)
          </h2>
          <p>
            Three independent forces collided in 2012 to change computing forever:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li><strong>Big Data:</strong> Millions of digitized images and books became available (ImageNet).</li>
            <li><strong>Video Game GPUs:</strong> Researchers realized graphics cards built for 3D games (NVIDIA GPUs) are massive parallel matrix-multiplication engines.</li>
            <li><strong>AlexNet (2012):</strong> Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton ran a Convolutional Neural Network (CNN) on two gaming GPUs, shattering image recognition benchmarks.</li>
          </ol>
          <p className="mt-4">
            <strong>The Problem with Sequences (RNNs and LSTMs):</strong> Language is sequential. An RNN read words one by one. It suffered from two fatal flaws: <em>Forgetfulness</em> (vanishing gradient across long paragraphs) and <em>No Parallelism</em> (word 2 could not run until word 1 finished), making training agonizingly slow.
          </p>
        </section>

        {/* Act III */}
        <section className="space-y-4 pt-8 border-t border-border">
          <Badge variant="outline" className="border-border text-xs font-mono">Act III</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            The 2017 Revolution: The Transformer
          </h2>
          <p>
            In June 2017, Google Brain published <strong>"Attention Is All You Need"</strong>. Instead of reading word-by-word, the <strong>Transformer</strong> reads the entire document at the exact same moment.
          </p>
          <Card className="p-6 bg-surface/50 border-border my-6">
            <h4 className="font-bold text-primary mb-2">The Mental Model of Self-Attention:</h4>
            <p className="text-sm text-secondary leading-relaxed">
              For every word (token), the Transformer creates three vectors: <strong>Query (Q)</strong> ("What am I looking for?"), <strong>Key (K)</strong> ("What do I offer?"), and <strong>Value (V)</strong> ("What information do I carry?").
              <br /><br />
              In the sentence: <em>"The animal didn't cross the street because <strong>it</strong> was too tired."</em> The attention mechanism calculates a 92% mathematical alignment between "it" and "animal", and only 4% with "street".
            </p>
          </Card>
          <p>
            <strong>Why it conquered the world:</strong> Zero forgetfulness (direct connection between any two words regardless of distance) and massive GPU parallelism across tens of thousands of H100 clusters.
          </p>
        </section>

        {/* Act IV */}
        <section className="space-y-4 pt-8 border-t border-border">
          <Badge variant="outline" className="border-border text-xs font-mono">Act IV</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            The Emergence of GPT &amp; Modern LLMs (2018 – 2022)
          </h2>
          <p>
            OpenAI bet on the <strong>Scaling Hypothesis</strong>: If you scale a decoder-only Transformer by 1,000x and feed it the entire open internet, emergent general intelligence will appear.
          </p>
          <div className="space-y-3 mt-4">
            <h4 className="font-bold text-primary">The 3 Stages of Training an LLM:</h4>
            <div className="p-4 rounded-xl bg-surface border border-border">
              <strong className="text-accent">Stage 1: Pretraining (99% of compute)</strong>
              <p className="text-xs text-secondary mt-1">Reads petabytes of text. Sole job: guess the next token. At this stage, it is a wild simulator.</p>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-border">
              <strong className="text-accent">Stage 2: Supervised Fine-Tuning (SFT)</strong>
              <p className="text-xs text-secondary mt-1">Learns the format of a helpful assistant through curated Q&amp;A dialogues.</p>
            </div>
            <div className="p-4 rounded-xl bg-surface border border-border">
              <strong className="text-accent">Stage 3: Alignment (RLHF / DPO)</strong>
              <p className="text-xs text-secondary mt-1">Reinforcement learning from human feedback nudges weights to make outputs helpful, honest, and harmless.</p>
            </div>
          </div>
        </section>

        {/* Act V & VI */}
        <section className="space-y-4 pt-8 border-t border-border">
          <Badge variant="outline" className="border-border text-xs font-mono">Act V &amp; VI</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
            The Modern Frontier (2024 – 2026)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <Card className="p-5 bg-surface/50 border-border">
              <h4 className="font-bold text-primary mb-2">1. Reasoning Models (Test-Time Compute)</h4>
              <p className="text-xs text-secondary leading-relaxed">
                Models like OpenAI o1/o3, Gemini 2.0 Flash Thinking, and DeepSeek-R1 don't just vomit words. They generate a hidden <strong>Chain of Thought</strong>, testing hypotheses, backtracking on errors, and spending 10–60 seconds thinking before answering.
              </p>
            </Card>

            <Card className="p-5 bg-surface/50 border-border">
              <h4 className="font-bold text-primary mb-2">2. On-Device Edge AI &amp; Quantization</h4>
              <p className="text-xs text-secondary leading-relaxed">
                4-bit quantization (GGUF) compresses 16-bit model weights with zero noticeable intelligence loss. Small Language Models (Llama-3.2-3B, Gemma 2) run directly on phones via <code>llama.cpp</code>, providing zero latency, zero cloud cost, and complete offline privacy.
              </p>
            </Card>

            <Card className="p-5 bg-surface/50 border-border">
              <h4 className="font-bold text-primary mb-2">3. Open Weights (Meta &amp; DeepSeek)</h4>
              <p className="text-xs text-secondary leading-relaxed">
                Proved open architectures with Multi-Head Latent Attention (MLA) and Mixture-of-Experts (MoE) can rival trillion-dollar proprietary models at a fraction of the compute cost.
              </p>
            </Card>

            <Card className="p-5 bg-surface/50 border-border">
              <h4 className="font-bold text-primary mb-2">4. Autonomous Agents &amp; MCP</h4>
              <p className="text-xs text-secondary leading-relaxed">
                Moving from chat interfaces to agents: Loop of Perception → Reasoning → Tool Calling → Action. Model Context Protocol (MCP) gives models access to local files, databases, and APIs.
              </p>
            </Card>
          </div>
        </section>

        {/* Epilogue */}
        <section className="space-y-4 pt-8 border-t border-border">
          <h2 className="text-2xl font-bold text-primary tracking-tight">
            Epilogue: How a Builder Wins
          </h2>
          <p>
            You don't need a PhD in linear algebra to capitalize on the AI revolution. The greatest economic value will not come from training foundation models from scratch; it will come from <strong>applying them with clean architecture to solve real human problems</strong>.
          </p>
          <div className="p-6 rounded-2xl bg-accent/5 border border-accent/20 text-primary font-medium mt-6">
            "The future belongs not to those who fear the machine, but to those who learn to conduct the orchestra."
          </div>
        </section>

      </article>

      {/* Footer Back Link */}
      <footer className="max-w-4xl mx-auto px-6 pt-12 border-t border-border flex justify-between items-center">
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
