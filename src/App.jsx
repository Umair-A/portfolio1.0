import { useEffect, useRef, useState } from "react";
import lasTapasShot from "./assets/lastapas.webp";
import arcadianShot from "./assets/arcadian.webp";
import engineericShot from "./assets/engineeric.webp";

// ————————————————————————————————————————————
// Mint Air palette
// ————————————————————————————————————————————
const C = {
  bg: "#F0F7F2",
  surface: "#FFFFFF",
  ink: "#122B22",
  muted: "#56705F",
  faint: "#8FA697",
  hairline: "#DCE7E0",
  accent: "#0F7B57",
  accentSoft: "#E3F1EA",
};

// ————————————————————————————————————————————
// Scroll reveal (IntersectionObserver — GSAP-style fade-up,
// zero dependencies; swap for gsap.from() in your repo if preferred)
// ————————————————————————————————————————————
function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setShown(true); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(18px)",
        transition: `opacity .7s cubic-bezier(.2,.7,.2,1) ${delay}ms, transform .7s cubic-bezier(.2,.7,.2,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// ————————————————————————————————————————————
// Small building blocks
// ————————————————————————————————————————————
const Mono = ({ children, color = C.faint, size = 12 }) => (
  <span
    className="uppercase"
    style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: size, letterSpacing: ".06em", color }}
  >
    {children}
  </span>
);

const Chip = ({ children }) => (
  <span
    className="rounded-full px-3 py-1"
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      fontSize: 11,
      color: C.muted,
      background: C.bg,
      border: `1px solid ${C.hairline}`,
    }}
  >
    {children}
  </span>
);

const BrowserFrame = ({ url, children }) => (
  <div
    className="w-full overflow-hidden rounded-xl"
    style={{ maxWidth: 430, background: "#fff", border: `1px solid ${C.hairline}`, boxShadow: "0 22px 50px -20px rgba(18,43,34,.22)" }}
  >
    <div className="flex items-center gap-1.5 px-3 py-2.5" style={{ borderBottom: `1px solid ${C.hairline}` }}>
      {[0, 1, 2].map((i) => (
        <i key={i} className="block rounded-full" style={{ width: 8, height: 8, background: C.hairline }} />
      ))}
      <div
        className="ml-2 flex h-4 flex-1 items-center rounded px-2"
        style={{ background: C.bg, fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: C.faint }}
      >
        {url}
      </div>
    </div>
    <div className="p-4">{children}</div>
  </div>
);

// ————————————————————————————————————————————
// Project preview illustrations
// ————————————————————————————————————————————
const ShopPreview = () => (
  <BrowserFrame url="storefront — live">
    <div className="mb-3 flex items-center justify-between">
      <div className="rounded" style={{ width: 64, height: 10, background: C.ink, opacity: 0.85 }} />
      <div className="relative" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.ink} strokeWidth="2">
          <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        <span
          className="absolute flex items-center justify-center rounded-full"
          style={{ top: -5, right: -7, width: 12, height: 12, background: C.accent, color: "#fff", fontSize: 7, fontWeight: 700 }}
        >
          2
        </span>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-2">
      {[["#DCE9E1", "PKR 2,450"], ["#E4E0D5", "PKR 1,890"], ["#D8E2E6", "PKR 3,200"], ["#E6DDDA", "PKR 990"]].map(([bg, price]) => (
        <div key={price} className="overflow-hidden rounded-md" style={{ border: `1px solid ${C.hairline}` }}>
          <div style={{ height: 44, background: bg }} />
          <div className="p-1.5">
            <div className="mb-1 rounded" style={{ height: 5, width: "70%", background: C.bg }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: C.accent }}>{price}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-3 flex items-center justify-between pt-2.5" style={{ borderTop: `1px solid ${C.hairline}`, fontFamily: "'JetBrains Mono', monospace", fontSize: 8.5, color: C.faint }}>
      <span style={{ color: C.accent }}>● LIVE · ACTIVE USERS</span>
      <span>ORDER #4821 <b style={{ color: C.accent, fontWeight: 500 }}>PAID ✓</b></span>
    </div>
  </BrowserFrame>
);

const TradingPreview = () => (
  <BrowserFrame url="terminal.4xportal.com">
    <div className="flex items-baseline justify-between pb-2">
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 500, color: C.ink }}>XAUUSD · M15</span>
      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.accent }}>▲ 2,341.80</span>
    </div>
    <svg viewBox="0 0 380 110" className="block w-full" aria-hidden="true">
      {[30, 60, 90].map((y) => (
        <line key={y} x1="0" y1={y} x2="380" y2={y} stroke="#EBF2ED" strokeWidth="1" />
      ))}
      <path
        d="M0,86 L30,78 L60,82 L90,64 L120,70 L150,52 L180,58 L210,40 L240,48 L270,30 L300,38 L330,22 L360,28 L380,18"
        fill="none" stroke={C.accent} strokeWidth="2" strokeLinejoin="round"
      />
      <path
        d="M0,86 L30,78 L60,82 L90,64 L120,70 L150,52 L180,58 L210,40 L240,48 L270,30 L300,38 L330,22 L360,28 L380,18 L380,110 L0,110 Z"
        fill={C.accent} opacity="0.07"
      />
      <circle cx="380" cy="18" r="3" fill={C.accent} />
    </svg>
    <div className="mt-3 pt-2.5" style={{ borderTop: `1px solid ${C.hairline}` }}>
      {[
        ["EA-07 · BUY 0.50", "+142.20 ✓", C.accent],
        ["EA-07 · SELL 1.00", "FILLED 0.3s", "#C0533E"],
        ["ALERT → #ops-slack", "SENT", C.accent],
      ].map(([l, r, col]) => (
        <div key={l} className="flex justify-between py-1" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: C.faint }}>
          <span>{l}</span>
          <b style={{ fontWeight: 500, color: col }}>{r}</b>
        </div>
      ))}
    </div>
  </BrowserFrame>
);

const ChatPreview = () => (
  <BrowserFrame url="support — live">
    <div className="flex flex-col gap-2">
      <div className="max-w-[75%] rounded-xl rounded-bl px-3 py-2" style={{ background: C.bg, fontSize: 10, lineHeight: 1.45, color: C.muted }}>
        Hi — my withdrawal is stuck on pending?
      </div>
      <div className="ml-auto max-w-[75%] rounded-xl rounded-br px-3 py-2" style={{ background: C.accent, fontSize: 10, lineHeight: 1.45, color: "#fff" }}>
        Checking your ticket now. One moment.
      </div>
      <div className="ml-auto max-w-[75%] rounded-xl rounded-br px-3 py-2" style={{ background: C.accent, fontSize: 10, lineHeight: 1.45, color: "#fff" }}>
        Found it — gateway flagged it for review. Cleared ✓
      </div>
      <div className="flex w-fit gap-1 rounded-xl px-3 py-2" style={{ background: C.bg }}>
        {[0, 1, 2].map((i) => (
          <i key={i} className="block rounded-full" style={{ width: 4, height: 4, background: C.faint }} />
        ))}
      </div>
    </div>
    <div className="mt-2.5 flex h-7 items-center justify-between rounded-lg px-2.5" style={{ border: `1px solid ${C.hairline}`, fontSize: 9, color: C.faint }}>
      <span>Type a reply…</span>
      <b style={{ color: C.accent, fontWeight: 600 }}>● 3 agents online</b>
    </div>
  </BrowserFrame>
);

const SearchPreview = () => (
  <BrowserFrame url="truthgpt.app">
    <div className="mb-3 flex items-center gap-2 rounded-lg px-3 py-2" style={{ border: `1px solid ${C.hairline}`, fontSize: 10, color: C.ink }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.faint} strokeWidth="2.5" aria-hidden="true">
        <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.5" y2="16.5" />
      </svg>
      what changed in the EU AI act this week?
    </div>
    {["90%", "75%", "90%", "60%"].map((w, i) => (
      <div key={i} className="mb-1.5 rounded" style={{ height: 7, width: w, background: C.bg }} />
    ))}
    <div className="mt-3 flex gap-1.5">
      {["[1] reuters", "[2] ec.europa", "[3] verge"].map((s) => (
        <span key={s} className="rounded px-1.5 py-0.5" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8, color: C.accent, background: C.accentSoft }}>
          {s}
        </span>
      ))}
    </div>
  </BrowserFrame>
);

// ————————————————————————————————————————————
// Live sites
// ————————————————————————————————————————————
const LIVE_SITES = [
  {
    name: "Las Tapas",
    host: "las-tapas.vercel.app",
    url: "https://las-tapas.vercel.app",
    img: lasTapasShot,
    meta: ["LIGHTHOUSE", "98 PERF", "100 SEO"],
    desc: "Commercial site for a Spanish tapas restaurant — mobile-first, edge-deployed, fast enough that the menu loads before the appetite fades.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
  },
  {
    name: "Arcadian Café",
    host: "arcadian-cafe.vercel.app",
    url: "https://arcadian-cafe.vercel.app",
    img: arcadianShot,
    meta: ["LIGHTHOUSE", "96 PERF", "100 A11Y"],
    desc: "Brand site for a café — warm, editorial layout with full menu, gallery, and location details, scoring 95+ on Google Lighthouse.",
    stack: ["React.js", "Tailwind CSS", "Vercel"],
  },
  {
    name: "Engineeric",
    host: "engineeric.com.pk",
    url: "https://engineeric.com.pk",
    img: engineericShot,
    meta: ["CATALOG", "QUOTES", "WHATSAPP"],
    desc: "Corporate site for an industrial engineering supplier in Lahore — product catalog across six equipment lines, quote requests, and WhatsApp support.",
    stack: ["Next.js", "React", "Tailwind CSS"],
  },
];

const SitePreview = ({ site }) => (
  <BrowserFrame url={site.host}>
    <div className="overflow-hidden rounded-md" style={{ border: `1px solid ${C.hairline}`, aspectRatio: "16 / 9" }}>
      <img
        src={site.img}
        alt={`Screenshot of ${site.name} — ${site.host}`}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
    </div>
    <div className="mt-2.5 flex items-center gap-1.5" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 8.5, color: C.faint }}>
      {site.meta.map((x, i) => (
        <b key={x} style={{ color: i === 0 ? C.faint : C.accent, fontWeight: 500 }}>{x}</b>
      ))}
    </div>
  </BrowserFrame>
);

function LiveCard({ site, delay = 0 }) {
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className="case-card flex h-full flex-col overflow-hidden rounded-2xl"
        style={{ background: C.surface, border: `1px solid ${C.hairline}` }}
      >
        <div
          className="flex items-center justify-center p-6"
          style={{ background: `linear-gradient(135deg, ${C.accentSoft}, #EDF4EF 65%)` }}
        >
          <SitePreview site={site} />
        </div>
        <div className="flex flex-1 flex-col p-7" style={{ borderTop: `1px solid ${C.hairline}` }}>
          <div className="flex items-baseline justify-between gap-3">
            <Mono color={C.accent}><span className="pulse">●</span> Live</Mono>
            <Mono size={10.5}>{site.host}</Mono>
          </div>
          <h3 className="mb-2 mt-3 text-xl" style={{ fontWeight: 700, letterSpacing: "-.01em", fontStretch: "112%", color: C.ink }}>
            {site.name}
          </h3>
          <p className="mb-5" style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.6 }}>{site.desc}</p>
          <div className="mb-6 flex flex-wrap gap-2">{site.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
          <a
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="case-link mt-auto inline-flex w-fit items-center gap-2 text-sm"
            style={{ fontWeight: 600, color: C.ink, textDecoration: "none" }}
          >
            Visit site <span className="arrow" style={{ color: C.accent, transition: "transform .18s" }}>→</span>
          </a>
        </div>
      </article>
    </Reveal>
  );
}

// ————————————————————————————————————————————
// Case study block
// ————————————————————————————————————————————
function Case({ tag, title, body, stack, link, linkLabel, flip, children }) {
  return (
    <Reveal>
      <article
        className={`case-card mb-7 grid overflow-hidden rounded-2xl md:grid-cols-2`}
        style={{ background: C.surface, border: `1px solid ${C.hairline}` }}
      >
        <div className={`flex flex-col p-8 md:p-11 ${flip ? "md:order-2" : ""}`}>
          <Mono color={C.accent}>{tag}</Mono>
          <h3 className="mb-3 mt-4 text-2xl md:text-[27px]" style={{ fontWeight: 700, letterSpacing: "-.015em", fontStretch: "112%", color: C.ink }}>
            {title}
          </h3>
          <p className="mb-5" style={{ color: C.muted, fontSize: 15.5, lineHeight: 1.65 }}>{body}</p>
          <div className="mb-7 flex flex-wrap gap-2">{stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
          <a
            href={link}
            target={link.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="case-link mt-auto inline-flex w-fit items-center gap-2 text-sm"
            style={{ fontWeight: 600, color: C.ink, textDecoration: "none" }}
          >
            {linkLabel} <span className="arrow" style={{ color: C.accent, transition: "transform .18s" }}>→</span>
          </a>
        </div>
        <div
          className={`flex items-center justify-center p-9 ${flip ? "md:order-1" : ""}`}
          style={{ background: `linear-gradient(135deg, ${C.accentSoft}, #EDF4EF 65%)`, minHeight: 320 }}
          aria-hidden="true"
        >
          {children}
        </div>
      </article>
    </Reveal>
  );
}

// ————————————————————————————————————————————
// Main page
// ————————————————————————————————————————————
export default function App() {
  return (
    <div style={{ background: C.bg, color: C.ink, fontFamily: "'Archivo', sans-serif", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&family=JetBrains+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; }
        ::selection { background: ${C.accent}; color: #fff; }
        .display { font-variation-settings: 'wdth' 122; }
        .display-tight { font-variation-settings: 'wdth' 118; }
        @keyframes pulse-dot { 0%,100% { opacity:1 } 50% { opacity:.3 } }
        .pulse { animation: pulse-dot 2.4s ease-in-out infinite; }
        @keyframes rise { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:none } }
        .hero-rise { animation: rise .7s cubic-bezier(.2,.7,.2,1) both; }
        .case-card { transition: transform .25s cubic-bezier(.2,.7,.2,1), box-shadow .25s; }
        .case-card:hover { transform: translateY(-3px); box-shadow: 0 18px 44px -18px rgba(18,43,34,.16); }
        .case-link:hover { color: ${C.accent} !important; }
        .case-link:hover .arrow { transform: translateX(4px); }
        .nav-link { color: ${C.muted}; transition: color .15s; text-decoration: none; }
        .nav-link:hover { color: ${C.ink}; }
        .nav-cta { transition: background .15s; }
        .nav-cta:hover { background: ${C.accent} !important; }
        .foot-link { transition: border-color .15s, color .15s; }
        .foot-link:hover { color: ${C.ink} !important; border-color: ${C.ink} !important; }
        .cta-em { transition: color .2s; }
        .cta-big:hover .cta-em { color: ${C.accent} !important; }
        :focus-visible { outline: 2px solid ${C.accent}; outline-offset: 3px; border-radius: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .hero-rise, .pulse { animation: none; }
          html { scroll-behavior: auto; }
          .case-card, .case-link .arrow { transition: none; }
          .case-card:hover { transform: none; }
        }
      `}</style>

      {/* ——— Nav ——— */}
      <nav
        className="sticky top-0 z-50"
        style={{ background: "rgba(240,247,242,.86)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.hairline}` }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="display text-sm" style={{ fontWeight: 700, letterSpacing: ".04em", color: C.ink, textDecoration: "none" }}>
            UA<b style={{ color: C.accent }}>.</b>
          </a>
          <div className="flex items-center gap-7">
            <ul className="hidden list-none gap-7 md:flex">
              {[["Work", "#work"], ["About", "#about"], ["Experience", "#experience"]].map(([l, h]) => (
                <li key={l}><a className="nav-link text-[13px]" href={h}>{l}</a></li>
              ))}
            </ul>
            <a
              href="mailto:umairahmad.0262@gmail.com"
              className="nav-cta rounded-full px-4 py-2 text-xs"
              style={{ fontWeight: 600, background: C.ink, color: "#fff", textDecoration: "none" }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </nav>

      {/* ——— Hero ——— */}
      <header id="top" className="mx-auto max-w-6xl px-5 pb-20 pt-16 md:px-8 md:pt-24">
        <p className="hero-rise mb-6 flex items-center gap-2.5">
          <span className="pulse inline-block rounded-full" style={{ width: 7, height: 7, background: C.accent }} aria-hidden="true" />
          <Mono color={C.accent}>Available for roles &amp; freelance</Mono>
        </p>
        <h1
          className="display hero-rise uppercase"
          style={{ animationDelay: ".08s", fontWeight: 750, fontSize: "clamp(52px, 9.5vw, 118px)", lineHeight: 0.94, letterSpacing: "-.02em" }}
        >
          Umair<br />
          Ahmad{" "}
          {/* <em style={{ fontStyle: "normal", color: "transparent", WebkitTextStroke: `1.5px ${C.ink}` }}>®</em> */}
        </h1>

        <div className="hero-rise mt-9 grid items-end gap-7 md:grid-cols-[1.5fr_1fr] md:gap-12" style={{ animationDelay: ".16s" }}>
          <p style={{ fontSize: 21, lineHeight: 1.5, color: C.muted, maxWidth: 560 }}>
            Full-stack developer who ships <strong style={{ color: C.ink, fontWeight: 600 }}>products people actually use</strong> — a live e-commerce platform with active customers, trading systems, real-time apps, and AI tools. Currently building across products at 4XPORTAL.
          </p>
          <div className="text-left md:text-right" style={{ color: C.faint, fontSize: 13.5, lineHeight: 1.8 }}>
            <b style={{ color: C.ink, fontWeight: 600 }}>Lahore, Pakistan</b> · UTC+5<br />
            Working with teams worldwide<br />
            React · Node · Python
          </div>
        </div>

        {/* Ticker strip */}
        <div
          className="hero-rise mt-14 flex flex-wrap"
          style={{ animationDelay: ".26s", borderTop: `1px solid ${C.hairline}`, borderBottom: `1px solid ${C.hairline}` }}
          aria-label="Quick facts"
        >
          {[
            ["Status", "● Open", true],
            ["Exp", "3+ yrs"],
            ["Projects shipped", "15+"],
            ["Lighthouse", "95+", true],
            ["Domain", "Fintech / Real-time"],
          ].map(([k, v, up]) => (
            <div key={k} className="mr-7 flex items-baseline gap-2.5 py-4">
              <Mono size={10.5}>{k}</Mono>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: up ? C.accent : C.ink, fontVariantNumeric: "tabular-nums" }}>
                {v}
              </span>
            </div>
          ))}
        </div>
      </header>

      {/* ——— Live sites ——— */}
      <section id="work" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <Reveal>
          <div className="mb-12 flex items-baseline justify-between">
            <h2 className="display-tight uppercase" style={{ fontWeight: 700, fontSize: "clamp(26px,3.6vw,38px)", letterSpacing: "-.015em" }}>
              Live Sites
            </h2>
            <Mono><span style={{ color: C.accent }}>// </span>Online right now</Mono>
          </div>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_SITES.map((site, i) => (
            <LiveCard key={site.host} site={site} delay={i * 90} />
          ))}
        </div>
      </section>

      {/* ——— Case studies ——— */}
      <section id="case-studies" className="mx-auto max-w-6xl px-5 pb-20 md:px-8">
        <Reveal>
          <div className="mb-12 flex items-baseline justify-between">
            <h2 className="display-tight uppercase" style={{ fontWeight: 700, fontSize: "clamp(26px,3.6vw,38px)", letterSpacing: "-.015em" }}>
              Selected Work
            </h2>
            <Mono><span style={{ color: C.accent }}>// </span>2021 — 2026</Mono>
          </div>
        </Reveal>

        <Case
          tag="E-commerce · 4XPORTAL · In production"
          title="A storefront with real customers, live today"
          body="An e-commerce web app built end-to-end with the team at 4XPORTAL — currently in production with active users browsing, ordering, and paying every day. Modernized from a legacy Laravel stack, with critical system alerts wired into Slack so issues are caught before customers feel them."
          stack={["Laravel", "React.js", "MySQL", "Slack API"]}
          link="#contact"
          linkLabel="Ask me about this"
        >
          <ShopPreview />
        </Case>
        <Case
          flip
          tag="Fintech · 4XPORTAL"
          title="Trading platform with automated execution"
          body="A high-performance trading platform built on the MT5 API, with custom Expert Advisors that automate order execution. Critical system alerts flow from Centroid Gateway straight into Slack — so the team knows before the client does."
          stack={["React.js", "Node.js", "MT5 API", "FIX API"]}
          link="#contact"
          linkLabel="Ask me about this"
        >
          <TradingPreview />
        </Case>

        <Case
          tag="Real-time · 4XPORTAL"
          title="Live customer service, built on sockets"
          body="A real-time customer service management system with live chat, group messaging, and support ticketing over Socket.io — plus a garage management system with role-based access for admins and mechanics, inventory, diagnostics, and financial auditing."
          stack={["Socket.io", "Node.js", "React.js", "RBAC"]}
          link="#contact"
          linkLabel="Ask me about this"
        >
          <ChatPreview />
        </Case>

        <Case
          flip
          tag="AI · Open source"
          title="truthGPT — search that reads for you"
          body="An AI-powered search assistant that pulls live results through the Google Search API and condenses them with Hugging Face Transformers. Ask a question, get a sourced summary — not ten blue links."
          stack={["Python", "FastAPI", "React", "Hugging Face"]}
          link="https://github.com/Umair-A/truthGPT"
          linkLabel="View source on GitHub"
        >
          <SearchPreview />
        </Case>
      </section>

      {/* ——— About ——— */}
      <section id="about" style={{ background: C.surface, borderTop: `1px solid ${C.hairline}`, borderBottom: `1px solid ${C.hairline}` }}>
        <div className="mx-auto grid max-w-6xl gap-11 px-5 py-20 md:grid-cols-[1.4fr_1fr] md:gap-16 md:px-8">
          <Reveal>
            <p style={{ fontSize: "clamp(20px,2.6vw,27px)", lineHeight: 1.45, fontWeight: 500, letterSpacing: "-.01em" }}>
            I like building software that has to work in the real world —{" "}
              <em style={{ fontStyle: "normal", color: C.accent }}>storefronts with paying customers, trading engines, live support systems.</em>{" "}
              The kind where "it works on my machine" isn't good enough.
            </p>
            <p className="mt-6" style={{ color: C.muted, fontSize: 16, maxWidth: 560, lineHeight: 1.6 }}>
            I started freelancing on Fiverr in 2021, shipping web products for 
            clients across time zones. Since late 2022 I've been a software engineer
             at 4XPORTAL in Lahore, where my work has ranged across very different products — trading 
             platforms and MT5 integrations early on, and these days an e-commerce app that's live in 
             production with active users, real-time systems, and whatever the next product needs. On the side, 
             I build things like truthGPT, because the best way to learn a tool is to ship something with it.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="list-none" style={{ borderTop: `1px solid ${C.hairline}` }}>
              {[
                ["Currently", "Software Engineer, 4XPORTAL"],
                ["Education", "BSc CS, GCU · 3.51 GPA"],
                ["Freelance", "10+ client projects delivered"],
                ["Core stack", "React · Node · Python"],
                ["Also fluent in", "Laravel · FastAPI · Docker"],
                ["Specialty", "Real-time & trading systems"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-5 py-4 text-sm" style={{ borderBottom: `1px solid ${C.hairline}` }}>
                  <span style={{ color: C.faint }}>{k}</span>
                  <span className="text-right" style={{ fontWeight: 600 }}>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ——— Experience + skills ——— */}
      <section id="experience" className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <Reveal>
          <div className="mb-12 flex items-baseline justify-between">
            <h2 className="display-tight uppercase" style={{ fontWeight: 700, fontSize: "clamp(26px,3.6vw,38px)", letterSpacing: "-.015em" }}>
              Where I've Worked
            </h2>
            <Mono><span style={{ color: C.accent }}>// </span>Track record</Mono>
          </div>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2">
          {[
            {
              when: "Oct 2022 — Present",
              role: "Software Engineer",
              org: "4XPORTAL · Lahore",
              body: "Full-stack engineering on fintech products: a trading platform with automated execution, a real-time CSM system, a garage management platform with RBAC, and modernizing a legacy Laravel e-commerce stack.",
            },
            {
              when: "Jan 2021 — Sep 2021",
              role: "Freelance Web Developer",
              org: "Fiverr · Remote",
              body: "Delivered 10+ web solutions for international clients — including a bulk certificate generator that automated digital credential issuance — and refactored existing codebases for speed and scalability.",
            },
          ].map((x, i) => (
            <Reveal key={x.role} delay={i * 100}>
              <div className="rounded-2xl p-8" style={{ background: C.surface, border: `1px solid ${C.hairline}` }}>
                <p className="mb-4"><Mono size={11}>{x.when}</Mono></p>
                <h3 className="text-xl" style={{ fontWeight: 650, letterSpacing: "-.01em" }}>{x.role}</h3>
                <p className="mb-4 mt-0.5 text-sm" style={{ color: C.accent, fontWeight: 550 }}>{x.org}</p>
                <p style={{ color: C.muted, fontSize: 15, lineHeight: 1.6 }}>{x.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-16" style={{ borderTop: `1px solid ${C.hairline}` }}>
            {[
              ["Languages", ["JavaScript (ES6+)", "Python", "PHP", "C/C++", "SQL", "HTML & CSS"]],
              ["Frameworks", ["React.js", "Node.js", "Express", "FastAPI", "Laravel", "Tailwind", "Material-UI"]],
              ["Tools & APIs", ["Git & GitHub", "Docker", "MetaTrader 5", "FIX API", "Postman", "Vercel"]],
            ].map(([h, items]) => (
              <div key={h} className="grid items-baseline gap-2 py-5 md:grid-cols-[190px_1fr] md:gap-7" style={{ borderBottom: `1px solid ${C.hairline}` }}>
                <h4><Mono size={11}>{h}</Mono></h4>
                <p className="flex flex-wrap items-baseline" style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.7 }}>
                  {items.map((s, i) => (
                    <span key={s} className="whitespace-nowrap">
                      {s}
                      {i < items.length - 1 && <i style={{ fontStyle: "normal", color: C.hairline, padding: "0 10px" }}>/</i>}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ——— Contact ——— */}
      <footer id="contact" className="mx-auto max-w-6xl px-5 pb-14 pt-24 md:px-8">
        <Reveal>
          <p className="mb-5"><Mono color={C.accent}>{"// Next project"}</Mono></p>
          <a
            href="mailto:umairahmad.0262@gmail.com"
            className="cta-big display-tight block uppercase"
            style={{
              fontWeight: 750,
              fontSize: "clamp(34px,6.4vw,76px)",
              letterSpacing: "-.02em",
              lineHeight: 1.02,
              textDecoration: "none",
              color: C.ink,
              maxWidth: 900,
            }}
          >
            Have something real-time, fintech, or just hard?{" "}
            <em className="cta-em" style={{ fontStyle: "normal", color: C.faint }}>Let's talk.</em>
          </a>
          <div className="mt-12 flex flex-wrap gap-7 text-sm" style={{ color: C.muted }}>
            {[
              ["umairahmad.0262@gmail.com", "mailto:umairahmad.0262@gmail.com"],
              ["GitHub", "https://github.com/Umair-A"],
              ["LinkedIn", "https://linkedin.com/in/umair-ahmad-253a8728b/"],
              ["+92 325 4070762", "tel:+923254070762"],
            ].map(([l, h]) => (
              <a key={l} href={h} className="foot-link pb-0.5" style={{ textDecoration: "none", color: C.muted, borderBottom: `1px solid ${C.hairline}` }}>
                {l}
              </a>
            ))}
          </div>
          <div
            className="mt-16 flex flex-wrap justify-between gap-3 pt-6 uppercase"
            style={{ borderTop: `1px solid ${C.hairline}`, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: ".06em", color: C.faint }}
          >
            <span>© 2026 Umair Ahmad</span>
            <span>Designed & built by hand · Lahore, PK</span>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
