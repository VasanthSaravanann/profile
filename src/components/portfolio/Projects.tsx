import { Section, Reveal } from "./Section";

type Project = {
  name: string;
  role: string;
  year: string;
  blurb: string;
  tags: string[];
  repo: string;
  demo?: string;
  demoLabel?: string;
};

const projects: Project[] = [
  {
    name: "binsight",
    role: "Data · Quality Engineering",
    year: "2026",
    blurb:
      "A QA-first waste-audit pipeline that joins Fulcrum building inspections and SurveyMonkey resident responses into Excel workbooks, a PivotTable workbook, a one-page council brief and a three-tab static portal — 62 Sydney and Melbourne buildings, 223 bin records and 274 survey responses generated from fixed seeds. Eleven quality rules caught 46 of 46 seeded defects with zero false alarms, and every artifact renders from one fingerprinted metrics.json that a verification script and CI refuse to ship out of sync.",
    tags: [
      "Python",
      "Data QA",
      "Excel PivotTables",
      "Fulcrum",
      "Static Portal",
    ],
    repo: "https://github.com/VasanthSaravanann/binsight",
    demo: "https://portal-psi-weld.vercel.app",
  },
  {
    name: "ciai-llm-leakage-prevention",
    role: "Security · LLM Privacy",
    year: "2026",
    blurb:
      "An LLM data-leakage prevention layer: a FastAPI control plane with a regex-plus-Presidio detection engine normalises evasion attempts before scanning for PII, secrets and India-specific IDs, then redacts or blocks prompts and writes tamper-evident audit logs with optional KMS envelope encryption. Ships a mitmproxy interceptor, a Docker staging stack and the LDOT dashboard, backed by a 45-point security audit covering homoglyphs, encoding tricks and prompt injection.",
    tags: ["Python", "FastAPI", "Presidio", "PII · Secrets", "Security Audit"],
    repo: "https://github.com/VasanthSaravanann/ciai-llm-leakage-prevention",
    demo: "https://ciai-llm-leakage-prevention.vercel.app",
  },
  {
    name: "Ledger",
    role: "Systems · Governance",
    year: "2026",
    blurb:
      "An audit-grade recorder for a deliberately narrow hiring pilot: every rejection is locked to a GATE, FIELD or ADMIN disposition, the copy a candidate received is signed by Legal and hashed, and each send appends to a hash chain a stdlib-only verifier can re-check without trusting the binary. Rust CLI plus a TanStack Start workspace preview — 136 tests, a 147-entry seeded log that verifies, and a tamper demo that fails at the first flipped byte.",
    tags: ["Rust", "Ed25519", "Hash Chain", "TanStack Start", "Governance"],
    repo: "https://github.com/VasanthSaravanann/Ledger",
    demo: "https://ledger-pilot-chi.vercel.app",
    demoLabel: "Live preview",
  },
  {
    name: "pi-subagent-cascade",
    role: "Tooling · LLM Agents",
    year: "2026",
    blurb:
      "Cheap-to-frontier escalation for delegated coding work, decided by the gate instead of a guess: a cheap model runs in a throwaway git worktree, gets one repair pass with the error text, and only then hands off to the frontier tier. Every attempt records its real cost to a JSONL ledger, with a per-repo spend ceiling, a single-flight lock and six fixtures that exercise each rung of the ladder.",
    tags: [
      "TypeScript",
      "Pi Extension",
      "Git Worktrees",
      "Model Routing",
      "Cost Ledger",
    ],
    repo: "https://github.com/VasanthSaravanann/pi-subagent-cascade",
  },
  {
    name: "mcp-provenance-boundary",
    role: "Security · LLM Agents",
    year: "2026",
    blurb:
      "A provenance boundary for cross-session LLM-agent memory: tool results are labelled at the MCP transport, the label survives summarisation and restart, and privileged calls that inherit it are denied (DENY_TAINT_PIVOT). 180/180 injected-memory attack calls blocked with 0/81 benign external flows stopped, benchmarked against AgentDojo and CaMeL across 433 tests and 6 models.",
    tags: ["Rust", "MCP", "Taint Tracking", "AgentDojo", "CaMeL"],
    repo: "https://github.com/VasanthSaravanann/mcp-provenance-boundary",
  },
  {
    name: "mmd-sprt-harness",
    role: "Systems · AI Safety",
    year: "2026",
    blurb:
      "A deployment-gating harness that ANDs four independent checks into one verdict — 3-gram RBF MMD² distributional attestation, exponential-decay SPRT convergence, P99-winsorized weighted-Spearman IPW correlation, and a Linux eBPF/kprobe canary interceptor. Measured 4.3 ms median fork→SIGKILL at 69K ringbuf events/s, with a Rust core and a Python reference cross-check.",
    tags: ["Rust", "eBPF · kprobe", "MMD²", "SPRT", "IPW"],
    repo: "https://github.com/VasanthSaravanann/mmd-sprt-harness",
  },
  {
    name: "cpp-rag",
    role: "Systems · Retrieval",
    year: "2026",
    blurb:
      "A local RAG pipeline written from scratch in C++ — libllama embeddings, overlapping byte-level chunking, a versioned memory-mapped vector index, and SIMD cosine / dot-product search. Builds with or without llama.cpp so storage and search stay testable offline.",
    tags: ["C++", "CMake", "libllama", "SIMD", "mmap Index"],
    repo: "https://github.com/VasanthSaravanann/cpp-rag",
  },
  {
    name: "biopharma-contamination-detection",
    role: "Research · Edge AI",
    year: "2026",
    blurb:
      "Physics-informed DSP plus an edge One-Class SVM ensemble that flags microbial contamination in biopharmaceutical runs from UV-Vis spectra and bioreactor telemetry. Hardened against factory-side covariate shift via adversarial retraining; a physics-aware MH-DDPM supplies synthetic augmentation for ablation only.",
    tags: ["Python", "UV-Vis DSP", "OCSVM", "MH-DDPM", "Edge Inference"],
    repo: "https://github.com/VasanthSaravanann/biopharma-contamination-detection",
  },
  {
    name: "MARL_DT",
    role: "Research · Digital Twin",
    year: "2025 — 2026",
    blurb:
      "Quantum Crew — physics-informed Digital Twins fused with Multi-Agent Reinforcement Learning (PPO / RLlib), generative scenario modelling and agentic LLM orchestration for sub-second adaptive manufacturing optimization.",
    tags: ["Digital Twin", "MARL · PPO", "RLlib", "Agentic AI", "Python"],
    repo: "https://github.com/VasanthSaravanann/MARL_DT",
  },
  {
    name: "synapse_llama-550k",
    role: "Data · LLM Training",
    year: "2026",
    blurb:
      "A 550K+ example medical-reasoning corpus blended from two source datasets, refactored out of interactive notebooks into modular Python and SLURM jobs for academic HPC — with training, evaluation and edge-deployment configurations.",
    tags: [
      "Medical Reasoning",
      "Dataset Curation",
      "SLURM",
      "Docker",
      "Edge Deploy",
    ],
    repo: "https://github.com/VasanthSaravanann/synapse_llama-550k",
  },
  {
    name: "Biopay",
    role: "Concept · Market Validation",
    year: "2025",
    blurb:
      "A product concept carried through market validation — positioning, demand testing and pricing signal — backed by a working React / TypeScript prototype of the payment experience.",
    tags: ["Concept", "Market Validation", "React", "TypeScript", "Shadcn UI"],
    repo: "https://github.com/VasanthSaravanann/Biopay",
    demo: "https://biopay.vercel.app",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="Selected Projects"
      title={
        <>
          Work across <em className="italic text-gradient-gold">research</em>,
          systems and product.
        </>
      }
    >
      <div className="space-y-px">
        {projects.map((p, i) => (
          <Reveal key={p.repo} delay={i * 0.05}>
            <article className="group grid gap-6 border-t border-border/40 py-10 transition-colors hover:bg-surface/40 md:grid-cols-[60px_1fr_1.6fr]">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-gold">
                0{i + 1}
              </div>
              <div>
                <h3 className="font-display text-2xl font-light leading-snug transition-colors group-hover:text-gold">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer">
                    {p.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {p.role}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {p.year}
                </div>
              </div>
              <div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {p.blurb}
                </p>
                <div className="mt-5 flex flex-wrap gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border/60 px-3 py-1.5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-6 font-mono text-[10px] uppercase tracking-[0.3em]">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold transition-opacity hover:opacity-70"
                  >
                    Source <span aria-hidden>↗</span>
                    <span className="sr-only">
                      {" "}
                      for {p.name} (opens in a new tab)
                    </span>
                  </a>
                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {p.demoLabel ?? "Live demo"} <span aria-hidden>↗</span>
                      <span className="sr-only">
                        {" "}
                        for {p.name} (opens in a new tab)
                      </span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
