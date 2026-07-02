import efineImg from "@/assets/project-efine.jpg";
import resumeImg from "@/assets/project-resume.jpg";
import complaintsImg from "@/assets/project-complaints.jpg";

export type ProjectDetail = {
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  desc: string;
  stack: string[];
  color: string;
  cover: string;
  gallery: { src: string; caption: string }[];
  overview: string;
  challenges: { title: string; body: string }[];
  solutions: { title: string; body: string }[];
  features: string[];
  architecture: string; // mermaid
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  repoUrl?: string;
};

export const PROJECTS: ProjectDetail[] = [
  {
    slug: "e-fine",
    tag: "01 / Fintech",
    title: "E-Fine",
    subtitle: "Online Traffic Fine Payment System",
    desc: "A full-stack platform where drivers look up vehicle-linked traffic fines, review pending dues from the database, and settle payments online with instant confirmation receipts.",
    stack: ["Django", "Python", "MySQL", "JavaScript", "HTML", "CSS"],
    color: "from-[color:var(--royal)] to-[color:var(--electric)]",
    cover: efineImg,
    gallery: [
      { src: efineImg, caption: "Driver dashboard — pending fines & payment history" },
      { src: efineImg, caption: "Vehicle lookup and fine detail view" },
      { src: efineImg, caption: "Secure checkout & instant receipt generation" },
    ],
    overview:
      "E-Fine replaces paper challans and long queues with a searchable online portal. Drivers enter a vehicle number, see every unpaid fine linked to that vehicle, and pay in a single flow — with a downloadable receipt and admin-side reconciliation.",
    challenges: [
      { title: "Trust & data integrity", body: "Traffic fine data is legally sensitive — any mismatch between the citation and the online record erodes user trust and creates disputes." },
      { title: "Fragmented data sources", body: "Fine records existed across officer-issued challans and a legacy database with inconsistent vehicle number formats." },
      { title: "Payment reliability", body: "A dropped transaction after the money leaves the user's bank is unacceptable in a government-facing product." },
    ],
    solutions: [
      { title: "Normalized MySQL schema", body: "Vehicle numbers are canonicalized on write; a single fine table drives lookups, reporting, and receipts so there is one source of truth." },
      { title: "Django transaction blocks", body: "Payment status and fine settlement live inside atomic transactions — either everything commits or nothing does, so no orphaned payments." },
      { title: "Receipt-first UX", body: "Every successful payment yields a signed receipt with fine ID, timestamp, and reference — downloadable and re-fetchable from the dashboard." },
    ],
    features: [
      "Vehicle-number lookup with instant fine list",
      "Admin console to file, edit, and close fines",
      "Atomic payment flow with transaction receipts",
      "Payment history and downloadable PDF receipts",
      "Responsive UI with server-rendered pages",
    ],
    architecture: `flowchart LR
  U[Driver] -->|Vehicle No.| W[Django Web Layer]
  A[Admin] --> W
  W --> V[Views & Forms]
  V --> B[Business Logic]
  B --> DB[(MySQL)]
  B --> PG[Payment Gateway]
  PG --> B
  B --> R[Receipt Generator]
  R --> U`,
    metrics: [
      { label: "Payment steps", value: "3" },
      { label: "Avg lookup time", value: "<1s" },
      { label: "Data model", value: "Normalized" },
    ],
  },
  {
    slug: "resume-analyzer",
    tag: "02 / AI · NLP",
    title: "Resume Sentiment Analyzer",
    subtitle: "NLP-powered resume improver",
    desc: "Users upload PDFs, DOCX, or TXT resumes. The system parses Skills, Experience, and Education, runs NLP sentiment analysis to flag weak phrasing, and returns a structured report with actionable rewrites.",
    stack: ["Python", "Django", "NLP", "Machine Learning", "MySQL"],
    color: "from-[color:var(--electric)] to-[color:var(--cyan-glow)]",
    cover: resumeImg,
    gallery: [
      { src: resumeImg, caption: "Upload flow — PDF / DOCX / TXT accepted" },
      { src: resumeImg, caption: "Section-level parsing with sentiment highlights" },
      { src: resumeImg, caption: "Actionable rewrite suggestions per bullet" },
    ],
    overview:
      "Most resumes fail on tone and clarity, not content. This tool ingests a resume, breaks it into logical sections, runs sentiment and confidence analysis on each bullet, and hands the user concrete rewrites — not vague feedback.",
    challenges: [
      { title: "Messy input formats", body: "PDF, DOCX, and TXT resumes vary wildly in structure — columns, tables, icons, and inconsistent headings." },
      { title: "Sentiment is not enough", body: "Raw polarity scores tell the user very little. 'Weak' bullets need reasons and a suggested rewrite." },
      { title: "Explainability", body: "Users don't trust a black box that just says 'this line is bad.'" },
    ],
    solutions: [
      { title: "Layered parser", body: "A multi-step parser normalizes text extraction, then a heuristic section classifier tags Skills, Experience, and Education blocks." },
      { title: "NLP + rewrite template", body: "Sentiment and hedging detection flag weak phrasing; a rules layer emits a rewrite pattern (\"Led team of X → Owned delivery of Y for Z\")." },
      { title: "Structured report UI", body: "Findings are shown inline against the original bullet with severity, reason, and one-click accept — no black box." },
    ],
    features: [
      "PDF, DOCX, TXT ingest with fallback extraction",
      "Section-level parsing (Skills / Experience / Education)",
      "Sentiment + confidence scoring per bullet",
      "Concrete rewrite suggestions, not just grades",
      "Exportable structured report",
    ],
    architecture: `flowchart TD
  U[User Upload] --> P[Parser]
  P --> T[Text Normalizer]
  T --> S[Section Classifier]
  S --> NLP[NLP Sentiment Engine]
  NLP --> R[Rewrite Rules]
  R --> RPT[Structured Report]
  RPT --> UI[Dashboard]
  UI --> U`,
    metrics: [
      { label: "Formats", value: "PDF · DOCX · TXT" },
      { label: "Sections parsed", value: "3+" },
      { label: "Feedback style", value: "Actionable" },
    ],
  },
  {
    slug: "complaint-intelligence",
    tag: "03 / ML · Analytics",
    title: "Proactive Complaint Intelligence",
    subtitle: "Customer signal → prevention",
    desc: "Complaint text is ingested via forms, CSVs, or APIs, categorized with NLP, then fed to ML models that forecast future complaint risk. A live dashboard surfaces alerts, trends, and preventive recommendations.",
    stack: ["React", "Flask", "Scikit-learn", "Pandas", "NLTK", "Chart.js"],
    color: "from-[color:var(--cyan-glow)] to-[color:var(--royal)]",
    cover: complaintsImg,
    gallery: [
      { src: complaintsImg, caption: "Live dashboard — volume, category mix, alerts" },
      { src: complaintsImg, caption: "Forecast view with confidence bands" },
      { src: complaintsImg, caption: "Category drill-down with root-cause hints" },
    ],
    overview:
      "Support teams usually react after a complaint spike. This platform pushes the timeline forward: it ingests complaint text, categorizes it, and forecasts near-term risk per category so teams can act before the queue explodes.",
    challenges: [
      { title: "Noisy free-text", body: "Complaints arrive as short, misspelled, emotional free text — hard for classic classifiers to categorize reliably." },
      { title: "Signal vs. noise", body: "Random daily swings can look like trends without seasonality-aware modeling." },
      { title: "Decision-friendly output", body: "A model that spits a number is useless if the operations team can't act on it." },
    ],
    solutions: [
      { title: "NLTK + curated lexicon", body: "Preprocessing pipeline normalizes text, then a topic classifier tags each complaint into business-meaningful categories." },
      { title: "Time-aware forecasting", body: "Scikit-learn models trained on rolling windows produce short-horizon forecasts per category with confidence bands." },
      { title: "Alert layer, not just charts", body: "The dashboard surfaces a small set of prioritized alerts with a recommended action, not a wall of graphs." },
    ],
    features: [
      "Multi-source ingest — forms, CSV upload, REST API",
      "NLP topic categorization per complaint",
      "Rolling-window ML forecasts per category",
      "Alert + recommendation feed",
      "Interactive Chart.js dashboards",
    ],
    architecture: `flowchart LR
  F[Forms] --> ING[Ingest API]
  C[CSV Upload] --> ING
  A[Partner APIs] --> ING
  ING --> PRE[Text Preprocess]
  PRE --> CLS[NLP Classifier]
  CLS --> STORE[(Datastore)]
  STORE --> ML[Forecast Models]
  ML --> DSH[React Dashboard]
  ML --> ALT[Alert Engine]
  ALT --> DSH`,
    metrics: [
      { label: "Ingest modes", value: "3" },
      { label: "Horizon", value: "Short-term" },
      { label: "Output", value: "Alerts + Trends" },
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
