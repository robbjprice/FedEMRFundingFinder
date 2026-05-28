import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Search,
  ExternalLink,
  Bookmark,
  BookmarkCheck,
  Sparkles,
  CalendarDays,
  Building2,
  MapPin,
  DollarSign,
  Download,
  RefreshCw,
  ShieldCheck,
  FlaskConical,
  BriefcaseBusiness,
  Landmark,
  Layers3
} from "lucide-react";
import "./styles.css";

const opportunities = [
  {
    id: "cihr-project-grant",
    title: "CIHR Project Grant",
    funder: "Canadian Institutes of Health Research",
    category: "Academic / Government Grants",
    subcategory: "Academic health research",
    geography: "Canada",
    fit: 88,
    deadline: "Spring and fall cycles",
    amount: "Variable research project funding",
    stage: "Research evidence generation",
    url: "https://cihr-irsc.gc.ca/e/49051.html",
    summary:
      "Strong fit when FedEMR.ai is framed as research infrastructure, methodology, or enabling technology for health services, clinical, epidemiology, implementation, or AI research.",
    whyFedemr:
      "Useful for UCalgary-led studies where the research question is primary and FedEMR.ai supports privacy-preserving analysis across sites.",
    tags: ["health research", "AI methods", "clinical research", "multi-site research", "Canada"]
  },
  {
    id: "nserc-alliance",
    title: "NSERC Alliance Grants",
    funder: "NSERC",
    category: "Academic / Government Grants",
    subcategory: "University-industry collaboration",
    geography: "Canada",
    fit: 86,
    deadline: "Rolling or stream-dependent",
    amount: "Variable, often partner-leveraged",
    stage: "Collaborative R&D",
    url: "https://www.nserc-crsng.gc.ca/Innovate-Innover/alliance-alliance/index_eng.asp",
    summary:
      "Good fit for university-led technical research with partner involvement, especially privacy-preserving AI, federated learning, and software methods development.",
    whyFedemr:
      "Works best when positioned around technical innovation, research collaboration, and partner-supported development rather than pure product sales.",
    tags: ["academic", "partner", "AI", "software", "federated learning"]
  },
  {
    id: "cfi-innovation-fund",
    title: "CFI Innovation Fund",
    funder: "Canada Foundation for Innovation",
    category: "Academic / Government Grants",
    subcategory: "Research infrastructure",
    geography: "Canada",
    fit: 82,
    deadline: "Competition-dependent",
    amount: "Large-scale infrastructure support",
    stage: "Infrastructure / consortium",
    url: "https://www.innovation.ca/apply-manage-awards/funding-opportunities/innovation-fund",
    summary:
      "Relevant for CHOIR-style infrastructure where FedEMR.ai supports distributed health AI research capacity across institutions.",
    whyFedemr:
      "Best positioned as part of a broader national or multi-provincial research infrastructure strategy, not simply as company revenue.",
    tags: ["infrastructure", "consortium", "health AI", "research network", "Canada"]
  },
  {
    id: "mitacs-accelerate",
    title: "Mitacs Accelerate",
    funder: "Mitacs",
    category: "Academic / Government Grants",
    subcategory: "Research internships",
    geography: "Canada",
    fit: 80,
    deadline: "Rolling",
    amount: "Internship/project-based support",
    stage: "Applied research / talent",
    url: "https://www.mitacs.ca/our-programs/accelerate/",
    summary:
      "Useful for graduate student or postdoctoral projects supporting FedEMR.ai research, validation, analytics, or implementation work.",
    whyFedemr:
      "Good bridge between academic research and practical company needs, especially when scoped as a defined research internship.",
    tags: ["students", "applied research", "commercial partner", "Canada"]
  },
  {
    id: "alberta-innovates-aice-validate",
    title: "Alberta Innovates - AICE Validate",
    funder: "Alberta Innovates",
    category: "Commercial-Targeted Funding",
    subcategory: "Commercial validation",
    geography: "Alberta, Canada",
    fit: 96,
    deadline: "Intake-dependent",
    amount: "Project-based non-dilutive support",
    stage: "Validation / early commercialization",
    url: "https://albertainnovates.ca/programs/",
    summary:
      "Excellent fit for validating FedEMR.ai market need, deployment planning, customer discovery, health AI commercialization, and pilot readiness.",
    whyFedemr:
      "This is one of the clearest commercial-facing opportunities because FedEMR.ai is moving from research platform into validated product and customer segments.",
    tags: ["commercialization", "Alberta", "validation", "health AI", "non-dilutive"]
  },
  {
    id: "nrc-irap",
    title: "NRC IRAP",
    funder: "National Research Council Canada",
    category: "Commercial-Targeted Funding",
    subcategory: "SME innovation",
    geography: "Canada",
    fit: 91,
    deadline: "Advisor-driven / intake-dependent",
    amount: "Project-based advisory and financial support",
    stage: "Product development / commercialization",
    url: "https://nrc.canada.ca/en/support-technology-innovation",
    summary:
      "Strong potential fit once FedEMR.ai has a clear technical roadmap, customer problem, development plan, and company-side commercialization pathway.",
    whyFedemr:
      "Likely useful for productizing the platform, improving deployment workflows, hardening software, and moving toward repeatable customer implementations.",
    tags: ["SME", "software", "innovation", "commercialization", "Canada"]
  },
  {
    id: "sred",
    title: "SR&ED Tax Incentive Program",
    funder: "Government of Canada / CRA",
    category: "Commercial-Targeted Funding",
    subcategory: "R&D tax credit",
    geography: "Canada",
    fit: 78,
    deadline: "Annual tax filing cycle",
    amount: "Tax credits based on eligible R&D expenses",
    stage: "Technical R&D",
    url: "https://www.canada.ca/en/revenue-agency/services/scientific-research-experimental-development-tax-incentive-program.html",
    summary:
      "Relevant if FedEMR.ai is solving technical uncertainty through experimental development, not just normal software buildout.",
    whyFedemr:
      "Worth tracking once the company has eligible salaries, contractors, and documented technical uncertainty. Boring paperwork, but money is money.",
    tags: ["tax credit", "software R&D", "technical uncertainty", "Canada"]
  },
  {
    id: "prairiescan",
    title: "PrairiesCan Business Scale-up and Productivity",
    funder: "Prairies Economic Development Canada",
    category: "Commercial-Targeted Funding",
    subcategory: "Scale-up / productivity",
    geography: "Prairie provinces, Canada",
    fit: 74,
    deadline: "Intake-dependent",
    amount: "Repayable or non-repayable support depending on stream",
    stage: "Scale-up",
    url: "https://prairiescan.gc.ca/",
    summary:
      "Potential fit later if FedEMR.ai demonstrates traction and needs support for growth, market expansion, or productivity improvements.",
    whyFedemr:
      "Probably not first stop, but worth monitoring as the company moves from validation to growth.",
    tags: ["scale-up", "Prairies", "SME", "growth", "Canada"]
  },
  {
    id: "sdtc",
    title: "Sustainable Development Technology Canada",
    funder: "SDTC",
    category: "Commercial-Targeted Funding",
    subcategory: "Commercial technology funding",
    geography: "Canada",
    fit: 52,
    deadline: "Program-dependent",
    amount: "Project-based support",
    stage: "Commercial technology",
    url: "https://www.sdtc.ca/",
    summary:
      "Only relevant if a future FedEMR.ai use case has a clear sustainability or climate-linked angle. Otherwise, weak fit.",
    whyFedemr:
      "Included as a low-fit example so the dashboard does not just flatter every opportunity like a golden retriever in a blazer.",
    tags: ["commercial tech", "sustainability", "low fit", "Canada"]
  },
  {
    id: "canhealth-network",
    title: "CAN Health Network",
    funder: "CAN Health Network",
    category: "Hybrid / Strategic Health Innovation",
    subcategory: "Health system procurement / adoption",
    geography: "Canada",
    fit: 84,
    deadline: "Challenge-dependent",
    amount: "Procurement/adoption support varies",
    stage: "Health system adoption",
    url: "https://canhealthnetwork.ca/",
    summary:
      "Potential fit if FedEMR.ai is matched to a health system challenge where a Canadian healthcare organization wants to validate or procure the solution.",
    whyFedemr:
      "Could be powerful once the product is packaged clearly enough for a health system buyer or innovation office.",
    tags: ["health system", "procurement", "Canadian company", "adoption"]
  },
  {
    id: "supercluster",
    title: "Canada's Global Innovation Clusters",
    funder: "Government of Canada / Innovation Clusters",
    category: "Hybrid / Strategic Health Innovation",
    subcategory: "Industry consortium",
    geography: "Canada",
    fit: 76,
    deadline: "Cluster-dependent",
    amount: "Project and consortium-based",
    stage: "Consortium / scale",
    url: "https://ised-isde.canada.ca/site/global-innovation-clusters/en",
    summary:
      "Could fit if FedEMR.ai joins a larger consortium involving AI, health data, secure infrastructure, or Canadian digital health innovation.",
    whyFedemr:
      "Best for larger partner-driven projects. Not ideal as a solo early-stage funding hunt.",
    tags: ["consortium", "industry", "AI", "scale", "Canada"]
  },
  {
    id: "creative-destruction-lab",
    title: "Creative Destruction Lab",
    funder: "CDL",
    category: "Commercial-Targeted Funding",
    subcategory: "Venture acceleration",
    geography: "Canada / global",
    fit: 70,
    deadline: "Cohort-dependent",
    amount: "Mentorship and investor access, not traditional grant funding",
    stage: "Venture development",
    url: "https://www.creativedestructionlab.com/",
    summary:
      "Not a grant, but useful to track for commercialization, mentorship, investor readiness, and customer discovery support.",
    whyFedemr:
      "Potentially useful once FedEMR.ai has sharper product packaging, customer segments, and a fundable growth narrative.",
    tags: ["accelerator", "venture", "commercialization", "not a grant"]
  }
];

const sourceRoadmap = [
  {
    name: "Official grant pages",
    category: "Academic / Government Grants",
    examples: "CIHR, NSERC, SSHRC, CFI, Mitacs, ResearchNet",
    method: "Use official pages, RSS feeds, calendar pages, and search APIs where available."
  },
  {
    name: "Federal and provincial innovation agencies",
    category: "Commercial-Targeted Funding",
    examples: "Alberta Innovates, NRC IRAP, PrairiesCan, ISED",
    method: "Monitor program pages and intake announcements. Scrape only where terms permit."
  },
  {
    name: "Health innovation and adoption networks",
    category: "Hybrid / Strategic Health Innovation",
    examples: "CAN Health Network, health innovation challenges, hospital innovation offices",
    method: "Track challenge calls, procurement-style opportunities, pilot calls, and innovation adoption programs."
  },
  {
    name: "Search API layer",
    category: "All categories",
    examples: "Google Programmable Search, Bing Web Search API, SerpAPI, Exa",
    method: "Use controlled keyword searches and store normalized results with duplicate detection."
  }
];

const categoryMeta = {
  "Academic / Government Grants": {
    icon: FlaskConical,
    description:
      "Best for UCalgary-led research, CHOIR-style infrastructure, tri-agency grants, academic collaborations, and projects where research objectives are central."
  },
  "Commercial-Targeted Funding": {
    icon: BriefcaseBusiness,
    description:
      "Best for FedEMR Technologies Inc. as a company: validation, productization, customer discovery, commercialization, software hardening, and SME innovation support."
  },
  "Hybrid / Strategic Health Innovation": {
    icon: Layers3,
    description:
      "Best for programs that sit between research, health system adoption, innovation procurement, and consortium-building."
  }
};

function getFitLabel(score) {
  if (score >= 90) return "Excellent fit";
  if (score >= 80) return "Strong fit";
  if (score >= 70) return "Possible fit";
  if (score >= 60) return "Weak but monitor";
  return "Low fit";
}

function categoryClass(category) {
  if (category === "Academic / Government Grants") return "academic";
  if (category === "Commercial-Targeted Funding") return "commercial";
  return "hybrid";
}

function exportCsv(rows) {
  const headers = [
    "Title",
    "Funder",
    "Category",
    "Subcategory",
    "Geography",
    "Fit",
    "Deadline",
    "Amount",
    "Stage",
    "URL",
    "Summary",
    "Why FedEMR"
  ];

  const csvRows = rows.map((item) => [
    item.title,
    item.funder,
    item.category,
    item.subcategory,
    item.geography,
    item.fit,
    item.deadline,
    item.amount,
    item.stage,
    item.url,
    item.summary,
    item.whyFedemr
  ]);

  const csv = [headers, ...csvRows]
    .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "fedemr-funding-opportunities.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState(new Set(["alberta-innovates-aice-validate", "nrc-irap", "cihr-project-grant"]));

  const categories = ["All", ...Object.keys(categoryMeta)];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return opportunities
      .filter((item) => category === "All" || item.category === category)
      .filter((item) => {
        if (!q) return true;
        const haystack = [
          item.title,
          item.funder,
          item.category,
          item.subcategory,
          item.geography,
          item.summary,
          item.whyFedemr,
          item.stage,
          ...item.tags
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => b.fit - a.fit);
  }, [query, category]);

  const counts = useMemo(() => {
    return opportunities.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1;
      return acc;
    }, {});
  }, []);

  function toggleSaved(id) {
    setSaved((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <main className="app-shell">
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={18} />
            FedEMR.ai funding finder
          </div>

          <h1>Find the grants, funding programs, and money-adjacent rabbit holes worth chasing.</h1>

          <p className="hero-copy">
            A GitHub-ready prototype for tracking Canadian funding opportunities relevant to FedEMR.ai across academic grants,
            government programs, commercial validation funding, SME innovation funding, and strategic health innovation programs.
          </p>

          <div className="hero-actions">
            <button className="primary-button">
              <RefreshCw size={18} />
              Run funding scan
            </button>
            <button className="secondary-button" onClick={() => exportCsv(filtered)}>
              <Download size={18} />
              Export CSV
            </button>
          </div>
        </div>

        <div className="hero-panel">
          <div className="metric">
            <span>Total leads</span>
            <strong>{opportunities.length}</strong>
          </div>
          <div className="metric">
            <span>Academic / government</span>
            <strong>{counts["Academic / Government Grants"] || 0}</strong>
          </div>
          <div className="metric">
            <span>Commercial-targeted</span>
            <strong>{counts["Commercial-Targeted Funding"] || 0}</strong>
          </div>
          <div className="metric">
            <span>Saved</span>
            <strong>{saved.size}</strong>
          </div>
        </div>
      </section>

      <section className="category-grid">
        {Object.entries(categoryMeta).map(([name, meta]) => {
          const Icon = meta.icon;
          return (
            <button
              key={name}
              className={`category-card ${categoryClass(name)} ${category === name ? "active" : ""}`}
              onClick={() => setCategory(category === name ? "All" : name)}
            >
              <Icon size={24} />
              <div>
                <h2>{name}</h2>
                <p>{meta.description}</p>
                <span>{counts[name] || 0} tracked opportunities</span>
              </div>
            </button>
          );
        })}
      </section>

      <section className="source-roadmap">
        <div className="section-heading">
          <ShieldCheck size={22} />
          <div>
            <h2>Collection strategy</h2>
            <p>
              Production version should avoid sketchy scraping. Use official feeds, APIs, search APIs, and permitted scraping only.
            </p>
          </div>
        </div>

        <div className="roadmap-grid">
          {sourceRoadmap.map((source) => (
            <article className="roadmap-card" key={source.name}>
              <div className="roadmap-title">
                <Landmark size={18} />
                <h3>{source.name}</h3>
              </div>
              <p><strong>Category:</strong> {source.category}</p>
              <p><strong>Examples:</strong> {source.examples}</p>
              <p>{source.method}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="filters">
        <div className="search-wrap">
          <Search size={20} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by funder, keyword, category, use case..."
          />
        </div>

        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          {categories.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </section>

      <section className="results">
        {filtered.map((item) => (
          <article className={`opportunity-card ${categoryClass(item.category)}`} key={item.id}>
            <div className="card-main">
              <div className="chips">
                <span className="chip">{item.category}</span>
                <span className="chip muted">{item.subcategory}</span>
                <span className="chip fit">{getFitLabel(item.fit)} · {item.fit}%</span>
              </div>

              <h2>{item.title}</h2>

              <div className="meta-row">
                <span><Building2 size={16} /> {item.funder}</span>
                <span><MapPin size={16} /> {item.geography}</span>
                <span><CalendarDays size={16} /> {item.deadline}</span>
                <span><DollarSign size={16} /> {item.amount}</span>
              </div>

              <p className="summary">{item.summary}</p>

              <div className="fedemr-fit">
                <strong>Why this matters for FedEMR.ai:</strong>
                <p>{item.whyFedemr}</p>
              </div>

              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="card-actions">
              <button className="icon-button" onClick={() => toggleSaved(item.id)} aria-label="Save opportunity">
                {saved.has(item.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
              </button>
              <a className="open-button" href={item.url} target="_blank" rel="noreferrer">
                Open <ExternalLink size={16} />
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="backend-note">
        <h2>Backend plan for the real scanner</h2>
        <p>
          GitHub Pages can host this dashboard, but the actual scanner needs a backend or scheduled job. Recommended next build:
          a GitHub Action or Supabase Edge Function that runs weekly, checks source URLs and search APIs, normalizes results,
          removes duplicates, calculates FedEMR.ai fit scores, and writes results to a JSON file or database.
        </p>

        <pre>{`Recommended data model:
{
  title,
  funder,
  category,
  subcategory,
  geography,
  deadline,
  amount,
  url,
  summary,
  eligibility,
  fitScore,
  sourceUrl,
  dateFound,
  lastChecked
}`}</pre>
      </section>
    </main>
  );
}

export default App;
