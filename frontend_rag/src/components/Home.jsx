import { useEffect, useRef, useState } from "react";
import heroIllustration from "../assets/rag-pipeline-hero.png";
import "./home.css";

const repository = "https://github.com/parajiholkar/magic_rag";

const examples = [
  {
    label: "Remote work",
    question: "Can I work from home on Fridays?",
    answer: "Yes. Friday can be one of your two remote days each week. Agree on the days with your manager in advance.",
    section: "Hybrid work",
    quote: "Employees may work remotely up to two days per week, Monday through Friday, with prior manager approval.",
  },
  {
    label: "Annual leave",
    question: "How much leave can I carry over?",
    answer: "You can carry up to five unused days into the next year. Use them by March 31.",
    section: "Time off",
    quote: "A maximum of five annual leave days may roll over. Carried days expire on March 31 of the following year.",
  },
  {
    label: "Expenses",
    question: "When should I submit travel receipts?",
    answer: "Submit your receipts within 14 days of returning from the trip.",
    section: "Travel",
    quote: "Travel reimbursement claims must include receipts and be filed within 14 days after the trip ends.",
  },
];

const steps = [
  ["Index the documents", "Magic RAG splits PDFs and Markdown files into overlapping passages. It stores vector representations in Qdrant and indexes the text for keyword search."],
  ["Search by wording and meaning", "BM25 finds exact terms like a policy code. Vector search can match “working from home” with a passage about remote work. Each search produces its own ranked list."],
  ["Combine the rankings", "Reciprocal Rank Fusion gives more weight to passages near the top of either list. A passage that ranks well in both searches gets credit from both."],
  ["Generate a grounded answer", "The top passages travel with the question to the language model. The model uses this context to draft an answer. In the playground, expand the sample source to compare each prepared answer with the original wording."],
];

function Wave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    function draw() {
      const { width, height } = canvas.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.fillStyle = "#215cf6";

      for (let x = 0; x < width; x += 4) {
        const position = x / width;
        const valley = Math.sin(Math.PI * position);
        const crest = 0.22 + 0.5 * valley ** 1.15 + 0.14 * position;
        const trough = 0.76 - 0.23 * Math.exp(-((position - 0.62) ** 2) / 0.035) - 0.1 * position;
        const fade = 1 - 0.93 * Math.exp(-((position - 0.49) ** 2) / 0.042);
        for (let row = 0; row < 48; row++) {
          const depth = row / 47;
          const y = (crest + (trough - crest) * depth) * height;
          context.globalAlpha = fade * (0.45 + 0.4 * depth);
          context.beginPath();
          context.arc(x + 0.7 * Math.sin(depth * 4 + position * 8), y, 0.95, 0, Math.PI * 2);
          context.fill();
        }
      }
    }

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  return <canvas className="landing-wave" ref={canvasRef} aria-hidden="true" />;
}

export default function Home() {
  const [active, setActive] = useState(0);
  const example = examples[active];

  return (
    <div className="landing">
      <Wave />
      <header className="landing-header">
        <a className="landing-brand" href="#">
          <svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
            <path d="M15 3Q17 16 30 18Q17 20 15 34Q13 20 0 18Q13 16 15 3M29 0Q30 6 36 7Q30 8 29 14Q28 8 22 7Q28 6 29 0M29 24Q30 28 34 29Q30 30 29 34Q28 30 24 29Q28 28 29 24" />
          </svg>
          Magic RAG
        </a>
        <nav aria-label="Home page navigation">
          <a href="#workspace">Playground</a>
          <a href="#pipeline">How it works</a>
        </nav>
        <a className="landing-btn" href={repository}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-1-2.6-2.4-1.7-2.4-2.4 2-.8 2.7 1.4 3.5 1.8 1 .6 2 .4 3 .1.1-.8.4-1.4.8-1.7-4-.5-6-2.1-6-6 0-1.3.5-2.4 1.3-3.2-.2-.4-.6-1.7.1-3.4 0 0 1-.3 3.5 1.3a12 12 0 0 1 6.4 0c2.5-1.6 3.5-1.3 3.5-1.3.7 1.7.3 3 .1 3.4.8.8 1.3 1.9 1.3 3.2 0 3.9-2 5.5-6 6 .6.5.9 1.3.9 2.4v3.4c0 .3.2.7.8.6A12 12 0 0 0 12 0" />
          </svg>
          View on GitHub
        </a>
      </header>

      <main>
        <div className="landing-hero">
          <div className="landing-hero-copy">
            <h1>Ask your PDFs.<br /><span>See the evidence.</span></h1>
            <p>Upload a PDF and ask a question. Magic RAG searches for relevant passages and shows the pages behind each answer.</p>
            <div className="landing-actions">
              <a className="landing-btn landing-primary" href="#workspace">
                Try the demo
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <path d="m7 4 6 6-6 6" />
                </svg>
              </a>
              <a className="landing-btn" href="#pipeline">See how it works</a>
            </div>
          </div>
          <div className="landing-hero-visual">
            <img
              src={heroIllustration}
              alt="Six-stage RAG diagram showing PDF chunking, indexing, keyword and vector search, rank fusion, reranking, and answer generation."
              width={1798}
              height={875}
              decoding="async"
            />
          </div>
        </div>

        <section id="demo" aria-labelledby="playground-title">
          <div className="playground-bar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="3" width="20" height="18" rx="4" />
              <path d="m6 8 4 4-4 4m6 0h6" />
            </svg>
            <strong id="playground-title">Retrieval playground</strong>
            <small>Sample data</small>
          </div>
          <div className="playground-body">
            <div className="playground-choices">
              {examples.map(({ label }, index) => (
                <button key={label} className="landing-btn" aria-pressed={index === active} onClick={() => setActive(index)}>{label}</button>
              ))}
            </div>
            <div aria-live="polite">
              <h3>{example.question}</h3>
              <p>{example.answer}</p>
              <details key={example.label}>
                <summary>Source · Employee handbook.pdf · {example.section}</summary>
                <p>“{example.quote}”</p>
              </details>
            </div>
          </div>
        </section>

        <section id="pipeline" aria-labelledby="pipeline-title">
          <h2 id="pipeline-title">How Magic RAG works</h2>
          <img
            className="pipeline-illustration"
            src={heroIllustration}
            alt="PDFs are indexed, searched by keywords and meaning, ranked as evidence, and used to generate an answer with citations."
            width={2172}
            height={724}
            loading="lazy"
            decoding="async"
          />
          {steps.map(([title, description], index) => (
            <details key={title} open={index === 0 || undefined}>
              <summary>{title}</summary>
              <p>{description}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="landing-footer">
        <span>Built by Paraji Holkar</span>
        <a href="#workspace">Open workspace</a>
        <a href={repository}>Source code</a>
      </footer>
    </div>
  );
}
