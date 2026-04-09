import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Info,
  Boxes,
  Mail,
  Search,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  MapPinned,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: Info },
  { id: "products", label: "Products", icon: Boxes },
  { id: "contact", label: "Contact", icon: Mail },
];

const products = [
  {
    title: "Present-Year Appraisal Tool",
    status: "Available",
    badge: "Live",
    description:
      "Estimate a home's current market position using property basics, comparable sales logic, neighborhood context, and seller-focused pricing guidance.",
    details:
      "Built around AI-assisted FSBO workflows, this tool helps sellers organize core property facts, compare likely comps, think through pricing logic, and frame a present-day value range with transparent assumptions.",
  },
  {
    title: "Future-Year Appraisal Tool",
    status: "Available",
    badge: "Live",
    description:
      "Model how a home's value could shift in a future year by combining current value, neighborhood direction, market momentum, and scenario-based appreciation logic.",
    details:
      "This experience is designed for sellers who want a forward-looking estimate for planning. It highlights assumptions, likely market drivers, and range-based thinking rather than a single guaranteed number.",
  },
  {
    title: "Realtor Assistance",
    status: "Coming Soon",
    badge: "Soon",
    description:
      "A seller-support workflow that helps compare service options, prepare questions, and decide when outside representation is worth the cost.",
    details:
      "Planned features include agent comparison checklists, commission tradeoff framing, decision prompts, and seller guidance for choosing support only when it adds measurable value.",
  },
  {
    title: "Contract Setup",
    status: "Coming Soon",
    badge: "Soon",
    description:
      "A guided document-prep workspace to organize disclosures, track versioning, and prepare contract materials for attorney review.",
    details:
      "This upcoming tool is intended to help sellers stay organized with checklists, form sequencing, and clean handoff preparation. It will support process clarity without replacing legal review.",
  },
];

const saleSignSvg = encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'>
    <defs>
      <linearGradient id='g' x1='0' x2='1'>
        <stop offset='0%' stop-color='#dbeafe'/>
        <stop offset='100%' stop-color='#f8fafc'/>
      </linearGradient>
    </defs>
    <rect width='1200' height='800' fill='url(#g)'/>
    <rect x='120' y='500' width='960' height='180' rx='22' fill='#dcfce7'/>
    <rect x='240' y='180' width='70' height='360' rx='10' fill='#475569'/>
    <rect x='250' y='140' width='400' height='40' rx='10' fill='#475569'/>
    <rect x='315' y='180' width='330' height='220' rx='20' fill='#0f172a'/>
    <text x='480' y='270' text-anchor='middle' font-family='Arial' font-size='58' fill='white' font-weight='700'>FOR SALE</text>
    <text x='480' y='340' text-anchor='middle' font-family='Arial' font-size='28' fill='#cbd5e1'>AI-Assisted Seller Workflow</text>
    <rect x='770' y='220' width='240' height='190' rx='20' fill='white' stroke='#cbd5e1' stroke-width='6'/>
    <path d='M820 370 V290 L890 240 L960 290 V370' fill='#bfdbfe' stroke='#2563eb' stroke-width='6'/>
    <rect x='880' y='315' width='30' height='55' fill='white'/>
    <circle cx='1030' cy='180' r='48' fill='#fde68a'/>
  </svg>
`);

const dashboardSvg = encodeURIComponent(`
  <svg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' viewBox='0 0 1200 800'>
    <rect width='1200' height='800' fill='#f8fafc'/>
    <rect x='90' y='90' width='1020' height='620' rx='28' fill='white' stroke='#e2e8f0' stroke-width='6'/>
    <rect x='130' y='140' width='280' height='150' rx='20' fill='#eff6ff'/>
    <rect x='450' y='140' width='280' height='150' rx='20' fill='#ecfeff'/>
    <rect x='770' y='140' width='280' height='150' rx='20' fill='#f0fdf4'/>
    <rect x='130' y='330' width='560' height='300' rx='20' fill='#f8fafc' stroke='#e2e8f0' stroke-width='4'/>
    <rect x='730' y='330' width='320' height='300' rx='20' fill='#f8fafc' stroke='#e2e8f0' stroke-width='4'/>
    <path d='M180 560 C250 500, 300 520, 360 450 S500 390, 640 420' fill='none' stroke='#2563eb' stroke-width='10' stroke-linecap='round'/>
    <rect x='780' y='390' width='220' height='150' rx='18' fill='#dbeafe'/>
    <path d='M820 510 V435 L890 385 L960 435 V510' fill='white' stroke='#2563eb' stroke-width='6'/>
    <rect x='878' y='462' width='26' height='48' fill='#dbeafe'/>
    <text x='270' y='205' text-anchor='middle' font-family='Arial' font-size='28' fill='#1e3a8a' font-weight='700'>Comps</text>
    <text x='590' y='205' text-anchor='middle' font-family='Arial' font-size='28' fill='#155e75' font-weight='700'>Pricing Logic</text>
    <text x='910' y='205' text-anchor='middle' font-family='Arial' font-size='28' fill='#166534' font-weight='700'>Future View</text>
  </svg>
`);

const imageCards = [
  {
    title: "AI-Powered Home Selling",
    subtitle:
      "A hobby centered on self-guided selling with modern tools, structured decisions, and direct seller control.",
    src: `data:image/svg+xml;charset=UTF-8,${saleSignSvg}`,
  },
  {
    title: "Comp Analysis and Pricing Logic",
    subtitle:
      "Use comparable homes, pricing logic, and net-to-seller thinking to build a more informed value range.",
    src: `data:image/svg+xml;charset=UTF-8,${dashboardSvg}`,
  },
  {
    title: "Workflow From Prep to Close",
    subtitle:
      "Prep the property, create listing copy, screen buyers, organize documents, and move through the sale in a repeatable way.",
    src: `data:image/svg+xml;charset=UTF-8,${saleSignSvg}`,
  },
  {
    title: "Digital Trends Making FSBO Easier",
    subtitle:
      "Online listings, e-signatures, virtual tours, and automated messaging make self-managed selling much more practical.",
    src: `data:image/svg+xml;charset=UTF-8,${dashboardSvg}`,
  },
];

function NavBar({ page, setPage }) {
  return (
    <div className="navbar-wrap">
      <div className="container navbar">
        <button onClick={() => setPage("home")} className="brand-button">
          <div className="brand-icon">
            <Home size={20} />
          </div>
          <div>
            <div className="brand-kicker">AI FSBO</div>
            <div className="brand-title">Home Appraisal Hub</div>
          </div>
        </button>

        <div className="nav-desktop">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = page === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`nav-pill ${active ? "nav-pill-active" : ""}`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="container nav-mobile">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`nav-pill ${active ? "nav-pill-active" : ""}`}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function SectionShell({ title, eyebrow, children }) {
  return (
    <div className="container section-shell">
      <div className="page-heading">
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
      </div>
      {children}
    </div>
  );
}

function FeatureCard({ icon: Icon, title, text }) {
  return (
    <div className="feature-card">
      <div className="feature-icon">
        <Icon size={20} />
      </div>
      <div className="feature-title">{title}</div>
      <div className="feature-text">{text}</div>
    </div>
  );
}

function MiniRow({ label, value }) {
  return (
    <div className="mini-row">
      <div className="mini-label">{label}</div>
      <div className="mini-value">{value}</div>
    </div>
  );
}

function HomePage({ address, setAddress, year, setYear, setPage }) {
  return (
    <SectionShell
      title="AI-guided home appraisal for independent sellers"
      eyebrow="Home"
    >
      <div className="grid-two">
        <div className="panel panel-large">
          <div className="tag">
            <Sparkles size={16} />
            Self-service appraisal workflow
          </div>

          <h2 className="hero-title">
            Search an address and estimate value with a cleaner, seller-first
            workflow.
          </h2>

          <p className="hero-copy">
            Explore present value, future-year scenarios, comp-driven pricing
            logic, and structured guidance for selling without relying entirely
            on a traditional realtor handoff.
          </p>

          <div className="search-box">
            <div className="search-grid">
              <label className="input-wrap input-wide">
                <Search size={18} className="input-icon" />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter a property address"
                />
              </label>

              <label className="input-wrap">
                <CalendarDays size={18} className="input-icon" />
                <input
                  value={year}
                  onChange={(e) =>
                    setYear(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))
                  }
                  placeholder="Year"
                />
              </label>

              <button className="primary-button" onClick={() => setPage("products")}>
                Start Appraisal
              </button>
            </div>
          </div>

          <div className="feature-grid">
            <FeatureCard
              icon={TrendingUp}
              title="Comp-driven pricing"
              text="Structure decisions around comparables, local context, and seller-facing tradeoffs."
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Clear process boundaries"
              text="Supports workflows and decisions while keeping legal and licensed work separate."
            />
            <FeatureCard
              icon={MapPinned}
              title="Neighborhood-aware"
              text="Frame property value with surrounding changes, buyer demand, and local signals."
            />
          </div>
        </div>

        <div className="panel panel-gradient">
          <div className="panel">
            <div className="preview-head">
              <h3>Staged website preview</h3>
              <span className="status-badge success">4 Pages</span>
            </div>
            <div className="stack">
              <MiniRow label="Navigation" value="Home · About · Products · Contact" />
              <MiniRow label="Core use case" value="AI-powered FSBO home selling" />
              <MiniRow label="Primary tools" value="Present appraisal · Future appraisal" />
              <MiniRow label="Planned tools" value="Realtor assistance · Contract setup" />
            </div>
            <div className="callout">
              The home page is designed to feel direct and familiar: simple
              navigation up top, a centered search experience, and a clear path
              into the product tools.
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function AboutPage() {
  const overview = useMemo(
    () =>
      "This hobby focuses on AI-powered home selling for owners who want more control over pricing, messaging, and the steps between listing and closing. The goal is to make the sale feel like a repeatable workflow: prepare the home, research comps, build pricing logic, publish stronger listing content, organize buyer communication, and stay structured through contract and closing milestones. It fits sellers who want to save money where possible, understand their own net-to-seller outcomes, and use AI as a drafting and decision-support partner. It also highlights an important boundary: AI can help organize research, compare scenarios, and speed up work, but it should not replace legal review or licensed expertise where those are required. At its best, this hobby blends curiosity, technology, negotiation, and process design into a smarter FSBO experience.",
    []
  );

  const highlights = [
    "Treat the home sale as a repeatable workflow: prep, list, market, screen, contract, and close.",
    "Use AI to draft listing copy, FAQs, showing messages, and organized seller communication.",
    "Compare tool spend, time, and labor against the fees you may avoid.",
    "Keep legal review, disclosures, and final compliance checks separate from AI drafting.",
  ];

  return (
    <SectionShell title="About the hobby" eyebrow="About">
      <div className="grid-two about-layout">
        <div className="panel panel-large">
          <h2>About the Hobby</h2>
          <p className="body-copy">{overview}</p>

          <div className="callout callout-soft">
            <div className="callout-title">What this includes</div>
            <ul className="bullet-list">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="image-grid">
          {imageCards.map((card) => (
            <div key={card.title} className="image-card">
              <img src={card.src} alt={card.title} />
              <div className="image-card-content">
                <h3>{card.title}</h3>
                <p>{card.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

function ProductsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionShell title="Products" eyebrow="Products">
      <div className="product-grid">
        {products.map((product, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.button
              layout
              key={product.title}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="product-card"
            >
              <div className="product-top">
                <div>
                  <div className={`status-badge ${product.badge === "Soon" ? "muted" : "success"}`}>
                    {product.badge}
                  </div>
                  <h3>{product.title}</h3>
                  <p className="product-description">{product.description}</p>
                </div>
                <ChevronDown
                  size={20}
                  className={`chevron ${isOpen ? "chevron-open" : ""}`}
                />
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="callout callout-soft">
                      <div className="callout-title">Expanded description</div>
                      <div className="body-copy compact">{product.details}</div>
                      <div className="status-inline">Status: {product.status}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </SectionShell>
  );
}

function ContactPage() {
  return (
    <SectionShell title="Contact" eyebrow="Contact">
      <div className="grid-two contact-layout">
        <div className="panel panel-large">
          <h2>Get in touch</h2>
          <p className="body-copy">
            Use the contact details below for questions about the appraisal
            workflow, product direction, or the broader AI-powered FSBO concept.
          </p>

          <div className="stack">
            <div className="contact-card">
              <div className="mini-label">Email</div>
              <div className="contact-value">
                yourname@example.com{" "}
                <span className="contact-note">(example, fictional)</span>
              </div>
            </div>
            <div className="contact-card">
              <div className="mini-label">Website</div>
              <div className="contact-value website-line">
                www.yourwebsite.com{" "}
                <span className="contact-note">(example, fictional)</span>
                <ExternalLink size={16} />
              </div>
            </div>
          </div>
        </div>

        <div className="panel panel-dashed">
          <h3>Replace these placeholders</h3>
          <p className="body-copy">
            This page is ready for your real contact info. Swap in your actual
            email address and live site URL so visitors can reach you directly
            once you publish the website.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [address, setAddress] = useState("");
  const [year, setYear] = useState("2026");

  return (
    <div className="app-shell">
      <NavBar page={page} setPage={setPage} />

      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.22 }}
        >
          {page === "home" && (
            <HomePage
              address={address}
              setAddress={setAddress}
              year={year}
              setYear={setYear}
              setPage={setPage}
            />
          )}
          {page === "about" && <AboutPage />}
          {page === "products" && <ProductsPage />}
          {page === "contact" && <ContactPage />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
