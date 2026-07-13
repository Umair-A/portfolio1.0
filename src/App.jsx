import { useEffect, useRef, useState } from "react";
import lasTapasShot from "./assets/lastapas.webp";
import arcadianShot from "./assets/arcadian.webp";
import engineericShot from "./assets/engineeric.webp";

// ————————————————————————————————————————————
// UA.SYS palette — after-hours trading floor
// ————————————————————————————————————————————
const C = {
  ground: "#0B1310",
  panel: "#111C16",
  bone: "#EAE4D6",
  muted: "#808F84",
  up: "#37D492",
  down: "#E15B45",
  hairline: "rgba(234,228,212,.14)",
};

const MONO = "'JetBrains Mono', ui-monospace, Consolas, monospace";
const SERIF = "Georgia, 'Times New Roman', serif";

// ————————————————————————————————————————————
// Scroll reveal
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
      { threshold: 0.12 }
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
        transform: shown ? "none" : "translateY(26px)",
        transition: `opacity .8s cubic-bezier(.16,.84,.28,1) ${delay}ms, transform .8s cubic-bezier(.16,.84,.28,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const Mono = ({ children, color = C.muted, size = 11 }) => (
  <span
    className="uppercase"
    style={{ fontFamily: MONO, fontSize: size, letterSpacing: ".08em", color }}
  >
    {children}
  </span>
);

// ————————————————————————————————————————————
// Live PKT clock
// ————————————————————————————————————————————
function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour12: false }) + " PKT");
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <Mono>{now}</Mono>;
}

// ————————————————————————————————————————————
// Ticking XAUUSD price
// ————————————————————————————————————————————
function GoldTick() {
  const [px, setPx] = useState({ v: 2341.8, dir: true });
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setPx((p) => {
        const d = (Math.sin(Date.now() / 3000) * 0.9 + (Math.random() - 0.45)) * 0.6;
        return { v: Math.max(2330, p.v + d), dir: d >= 0 };
      });
    }, 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <b style={{ fontWeight: 500, color: px.dir ? C.up : C.down }}>
      {px.v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {px.dir ? "▲" : "▼"}
    </b>
  );
}

// ————————————————————————————————————————————
// Section header
// ————————————————————————————————————————————
const SecHead = ({ title, note }) => (
  <Reveal>
    <div
      className="flex items-baseline justify-between gap-4 pb-6"
      style={{ borderBottom: `1px solid ${C.hairline}` }}
    >
      <h2 className="display uppercase" style={{ fontWeight: 800, fontSize: "clamp(30px,5vw,56px)", letterSpacing: "-.02em", lineHeight: 1 }}>
        {title}
      </h2>
      <Mono><span style={{ color: C.up }}>// </span>{note}</Mono>
    </div>
  </Reveal>
);

// ————————————————————————————————————————————
// Live index — rows with cursor-follow preview
// ————————————————————————————————————————————
const LIVE_SITES = [
  {
    idx: "LT—01",
    name: "Las Tapas",
    host: "las-tapas.vercel.app",
    url: "https://las-tapas.vercel.app",
    img: lasTapasShot,
    kind: "Restaurant · Dubai",
    stack: "React · Tailwind · Vercel",
    cap: "las-tapas.vercel.app — 98 perf / 100 seo",
  },
  {
    idx: "AC—02",
    name: "Arcadian Café",
    host: "arcadian-cafe.vercel.app",
    url: "https://arcadian-cafe.vercel.app",
    img: arcadianShot,
    kind: "Café · Lahore",
    stack: "React · Tailwind · Vercel",
    cap: "arcadian-cafe.vercel.app — 96 perf / 100 a11y",
  },
  {
    idx: "EN—03",
    name: "Engineeric",
    host: "engineeric.com.pk",
    url: "https://engineeric.com.pk",
    img: engineericShot,
    kind: "Industrial · Lahore",
    stack: "Next.js · React",
    cap: "engineeric.com.pk — catalog / quotes / whatsapp",
  },
];

function LiveIndex() {
  const peekRef = useRef(null);
  const [peek, setPeek] = useState(null);

  const move = (e) => {
    const el = peekRef.current;
    if (!el) return;
    const w = 400;
    const h = el.offsetHeight || 240;
    el.style.left = Math.min(e.clientX + 28, window.innerWidth - w - 16) + "px";
    el.style.top = Math.min(Math.max(e.clientY - h / 2, 12), window.innerHeight - h - 12) + "px";
  };

  return (
    <>
      {LIVE_SITES.map((s, i) => (
        <Reveal key={s.host} delay={i * 60}>
          <a
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            className="index-row grid items-baseline gap-x-7 gap-y-4"
            onMouseEnter={() => setPeek(s)}
            onMouseLeave={() => setPeek(null)}
            onMouseMove={move}
          >
            <Mono size={12}>{s.idx}</Mono>
            <span className="row-name display uppercase" style={{ fontWeight: 800, fontSize: "clamp(26px,4.6vw,52px)", letterSpacing: "-.02em", lineHeight: 1, transition: "color .2s" }}>
              {s.name}
            </span>
            <span className="row-meta" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: C.muted, lineHeight: 1.9 }}>
              {s.kind}<br />{s.stack}
            </span>
            <span className="row-go" style={{ fontFamily: MONO, fontSize: 12, color: C.up }}>
              VISIT <i className="arrow" style={{ fontStyle: "normal", display: "inline-block", transition: "transform .2s" }}>↗</i>
            </span>
            <img
              className="inline-shot rounded-md"
              src={s.img}
              alt={`Screenshot of ${s.name} — ${s.host}`}
              loading="lazy"
              style={{ border: `1px solid ${C.hairline}` }}
            />
          </a>
        </Reveal>
      ))}

      <div
        ref={peekRef}
        className="peek overflow-hidden rounded-lg"
        style={{
          position: "fixed",
          zIndex: 30,
          width: 400,
          pointerEvents: "none",
          opacity: peek ? 1 : 0,
          transform: peek ? "scale(1)" : "scale(.94)",
          transition: "opacity .18s, transform .18s",
          border: `1px solid ${C.hairline}`,
          background: C.panel,
          boxShadow: "0 30px 80px -20px rgba(0,0,0,.7)",
        }}
        aria-hidden="true"
      >
        {peek && (
          <>
            <img src={peek.img} alt="" className="block w-full" />
            <div className="px-3 py-2 uppercase" style={{ fontFamily: MONO, fontSize: 10, letterSpacing: ".08em", color: C.up, borderTop: `1px solid ${C.hairline}` }}>
              {peek.cap}
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ————————————————————————————————————————————
// Production ledger
// ————————————————————————————————————————————
const LEDGER = [
  {
    id: "TXN—001",
    status: "IN PRODUCTION",
    domain: "E-COMMERCE",
    title: "A storefront with real customers, live today",
    body: "Built end-to-end with the team at 4XPORTAL — active users browsing, ordering, and paying every day. Modernized from a legacy Laravel stack, with critical alerts wired into Slack so issues are caught before customers feel them.",
    fills: "LARAVEL / REACT / MYSQL / SLACK API",
  },
  {
    id: "TXN—002",
    status: "IN PRODUCTION",
    domain: "FINTECH",
    title: "Trading platform with automated execution",
    body: "High-performance trading on the MT5 API with custom Expert Advisors automating order execution. Centroid Gateway alerts flow straight into Slack — the team knows before the client does.",
    fills: "REACT / NODE / MT5 API / FIX API",
    tail: ["SELL 1.00 FILLED 0.3s", C.down],
  },
  {
    id: "TXN—003",
    status: "IN PRODUCTION",
    domain: "REAL-TIME",
    title: "Live customer service, built on sockets",
    body: "Real-time CSM with live chat, group messaging, and ticketing over Socket.io — plus a garage management system with role-based access, inventory, diagnostics, and financial auditing.",
    fills: "SOCKET.IO / NODE / REACT / RBAC",
  },
  {
    id: "TXN—004",
    status: "OPEN SOURCE",
    domain: "AI",
    title: "truthGPT — search that reads for you",
    body: "AI search assistant pulling live results through the Google Search API, condensed with Hugging Face Transformers. Ask a question, get a sourced summary — not ten blue links.",
    fills: "PYTHON / FASTAPI / REACT / HUGGING FACE",
    link: ["https://github.com/Umair-A/truthGPT", "VIEW SOURCE ↗"],
  },
];

// ————————————————————————————————————————————
// Main page
// ————————————————————————————————————————————
export default function App() {
  return (
    <div style={{ background: C.ground, color: C.bone, fontFamily: "'Archivo', 'Helvetica Neue', sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&family=JetBrains+Mono:wght@400;500&display=swap');
        html { scroll-behavior: smooth; background: ${C.ground}; }
        ::selection { background: ${C.up}; color: #06130C; }
        .display { font-variation-settings: 'wdth' 120; }
        @keyframes pulse-dot { 0%,100% { opacity:1 } 50% { opacity:.25 } }
        .pulse { animation: pulse-dot 2.2s ease-in-out infinite; }
        @keyframes rise-up { from { transform: translateY(110%) } to { transform: none } }
        .ln { display:block; overflow:hidden; }
        .ln > span { display:block; animation: rise-up .9s cubic-bezier(.16,.84,.28,1) both; }
        .ln-stroke > span { animation-delay: .12s; color: transparent; -webkit-text-stroke: 2px ${C.bone}; }
        @keyframes fade-in { from { opacity:0; transform:translateY(14px) } to { opacity:1; transform:none } }
        .thesis { animation: fade-in 1s .5s both; }
        @keyframes slide { to { transform: translateX(-50%) } }
        .ticker-track { display:flex; width:max-content; animation: slide 36s linear infinite; }
        .index-row {
          grid-template-columns: 70px 1fr auto auto;
          padding: 38px 8px; border-bottom: 1px solid ${C.hairline};
          text-decoration: none; color: inherit;
          transition: background .25s, padding-left .25s;
        }
        .index-row:hover { background: ${C.panel}; padding-left: 22px; }
        .index-row:hover .row-name { color: ${C.up}; }
        .index-row:hover .arrow { transform: translate(4px,-4px); }
        .index-row .inline-shot { display: none; }
        @media (max-width: 820px) {
          .index-row { grid-template-columns: 44px 1fr; }
          .index-row .row-meta, .index-row .row-go { grid-column: 2; text-align: left; }
          .index-row .inline-shot { display: block; grid-column: 1 / -1; width: 100%; }
        }
        @media (hover: none), (max-width: 820px) { .peek { display: none !important; } }
        .foot-link { transition: color .2s, border-color .2s; }
        .foot-link:hover { color: ${C.bone} !important; border-color: ${C.up} !important; }
        .cta-serif { transition: color .25s; }
        .cta-big:hover .cta-serif { color: ${C.up} !important; }
        :focus-visible { outline: 2px solid ${C.up}; outline-offset: 3px; border-radius: 2px; }
        @media (max-width: 720px) { .hide-m { display: none; } }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .ln > span, .thesis, .pulse { animation: none; }
          .ticker-track { animation: none; }
          .index-row, .arrow { transition: none; }
        }
      `}</style>

      {/* ——— system bar ——— */}
      <div
        className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-4 px-6 py-3.5"
        style={{ background: "rgba(11,19,16,.82)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${C.hairline}` }}
      >
        <a href="#top" style={{ textDecoration: "none" }}>
          <Mono color={C.bone}><b style={{ fontWeight: 500 }}>UA.</b></Mono>
        </a>
        <div className="flex items-baseline gap-6">
          <span className="hide-m"><Mono>31.5204°N 74.3587°E</Mono></span>
          <span className="hide-m"><Clock /></span>
          <a href="#contact" style={{ textDecoration: "none" }}>
            <Mono color={C.up}>
              <span className="pulse mr-1.5 inline-block rounded-full align-[1px]" style={{ width: 7, height: 7, background: C.up }} />
              OPEN FOR WORK
            </Mono>
          </a>
        </div>
      </div>

      {/* ——— hero ——— */}
      <header id="top" className="mx-auto max-w-[1280px] px-6 pt-36">
        <p className="mb-8">
          <Mono>Full-stack developer · Lahore, PK </Mono>
        </p>
        <h1 className="display uppercase" style={{ fontWeight: 800, fontSize: "clamp(64px,13.5vw,190px)", lineHeight: 0.86, letterSpacing: "-.035em", margin: "0 0 40px -4px" }}>
          <span className="ln"><span>Umair</span></span>
          <span className="ln ln-stroke"><span>Ahmad</span></span>
        </h1>
        <p className="thesis" style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: "clamp(22px,3.2vw,38px)", lineHeight: 1.3, maxWidth: "21ch", textWrap: "balance" }}>
          I build software that survives contact with production{" "}
          <span style={{ fontStyle: "normal", fontFamily: MONO, fontSize: ".55em", letterSpacing: ".08em", color: C.up, verticalAlign: 4 }}>▲ LIVE</span>
        </p>

        {/* ticker */}
        <div className="mt-20 overflow-hidden" style={{ borderTop: `1px solid ${C.hairline}`, borderBottom: `1px solid ${C.hairline}` }} aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((n) => (
              <div key={n} className="flex gap-11 whitespace-nowrap px-6 py-4 uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".08em", color: C.muted }}>
                <span>EXP <b style={{ fontWeight: 500, color: C.up }}>3+ YRS ▲</b></span>
                <span>SHIPPED <b style={{ fontWeight: 500, color: C.up }}>15+ PROJECTS</b></span>
                <span>LIGHTHOUSE <b style={{ fontWeight: 500, color: C.up }}>98 PERF</b></span>
                <span>XAUUSD <GoldTick /></span>
                <span>ORDER #4821 <b style={{ fontWeight: 500, color: C.up }}>PAID ✓</b></span>
                <span>SITES LIVE <b style={{ fontWeight: 500, color: C.up }}>3</b></span>
                <span>STACK <b style={{ fontWeight: 500, color: C.bone }}>REACT · NODE · PYTHON</b></span>
                <span>UPTIME <b style={{ fontWeight: 500, color: C.up }}>SINCE 2021</b></span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ——— live index ——— */}
      <section id="work" className="mx-auto max-w-[1280px] px-6 pt-32">
        <SecHead title="Live Index" note="deployed & serving users — hover a row" />
        <LiveIndex />
      </section>

      {/* ——— production ledger ——— */}
      <section id="ledger" className="mx-auto max-w-[1280px] px-6 pt-32">
        <SecHead title="Production Ledger" note="systems built at 4XPORTAL & beyond" />
        {LEDGER.map((x, i) => (
          <Reveal key={x.id} delay={i * 60}>
            <article className="grid gap-5 py-11 md:grid-cols-[130px_1.1fr_1.4fr] md:gap-9" style={{ borderBottom: `1px solid ${C.hairline}`, padding: "44px 8px" }}>
              <div className="uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".08em", color: C.muted, lineHeight: 2.1 }}>
                {x.id}<b className="block" style={{ color: C.up, fontWeight: 500 }}>{x.status}</b>{x.domain}
              </div>
              <h3 className="display uppercase" style={{ fontWeight: 800, fontSize: "clamp(22px,2.8vw,32px)", letterSpacing: "-.015em", lineHeight: 1.05, textWrap: "balance", margin: 0 }}>
                {x.title}
              </h3>
              <div>
                <p className="mb-3.5" style={{ color: C.muted, fontSize: 15.5, lineHeight: 1.7, maxWidth: "58ch" }}>{x.body}</p>
                <div className="uppercase" style={{ fontFamily: MONO, fontSize: 11, letterSpacing: ".06em", lineHeight: 2.2, color: C.muted }}>
                  <span style={{ color: C.up }}>FILL ✓</span> {x.fills}
                  {x.tail && <> &nbsp;·&nbsp; <span style={{ color: x.tail[1] }}>{x.tail[0]}</span></>}
                  {x.link && (
                    <>
                      {" "}&nbsp;·&nbsp;{" "}
                      <a href={x.link[0]} target="_blank" rel="noopener noreferrer" className="foot-link" style={{ color: C.up, textDecoration: "none", borderBottom: `1px solid ${C.hairline}`, paddingBottom: 2 }}>
                        {x.link[1]}
                      </a>
                    </>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* ——— operator ——— */}
      <section id="operator" className="mx-auto max-w-[1280px] px-6 pt-32">
        <SecHead title="The Operator" note="who's on call" />
        <div className="grid gap-11 pt-14 md:grid-cols-[1.3fr_1fr] md:gap-16">
          <Reveal>
            <p style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: "clamp(20px,2.4vw,28px)", lineHeight: 1.5, textWrap: "balance" }}>
              I like the kind of software where <em style={{ fontStyle: "normal", color: C.up, fontFamily: "'Archivo', sans-serif", fontWeight: 700 }}>"it works on my machine"</em> isn't good enough — storefronts with paying customers, trading engines, live support systems. Freelancing since 2021, engineering at 4XPORTAL since 2022.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <ul className="list-none" style={{ borderTop: `1px solid ${C.hairline}` }}>
              {[
                ["Currently", "Software Engineer, 4XPORTAL"],
                ["Education", "BSc CS, GCU · 3.51 GPA"],
                ["Freelance", "10+ client projects delivered"],
                ["Core stack", "React · Node · Python"],
                ["Also fluent", "Laravel · FastAPI · Docker"],
                ["Specialty", "Real-time & trading systems"],
              ].map(([k, v]) => (
                <li key={k} className="flex justify-between gap-5 py-3.5 text-sm" style={{ borderBottom: `1px solid ${C.hairline}` }}>
                  <Mono>{k}</Mono>
                  <span className="text-right" style={{ fontWeight: 500 }}>{v}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ——— footer ——— */}
      <footer id="contact" className="mx-auto max-w-[1280px] px-6 pb-14 pt-36">
        <Reveal>
          <p className="mb-6"><Mono><span style={{ color: C.up }}>// </span>place your order</Mono></p>
          <a
            className="cta-big display block uppercase"
            href="mailto:umairahmad.0262@gmail.com"
            style={{ fontWeight: 800, fontSize: "clamp(42px,8.6vw,120px)", letterSpacing: "-.03em", lineHeight: 0.95, textDecoration: "none", color: C.bone }}
          >
            Have something real-time, fintech, or just hard?{" "}
            <span className="cta-serif" style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 400, textTransform: "none", letterSpacing: 0, color: C.muted }}>
              Let's talk.
            </span>
          </a>
          <div className="mt-14 flex flex-wrap gap-8">
            {[
              ["umairahmad.0262@gmail.com", "mailto:umairahmad.0262@gmail.com"],
              ["GitHub", "https://github.com/Umair-A"],
              ["LinkedIn", "https://linkedin.com/in/umair-ahmad-253a8728b/"],
              ["+92 325 4070762", "tel:+923254070762"],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                target={h.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="foot-link pb-1 uppercase"
                style={{ fontFamily: MONO, fontSize: 12, letterSpacing: ".08em", color: C.muted, textDecoration: "none", borderBottom: `1px solid ${C.hairline}` }}
              >
                {l}
              </a>
            ))}
          </div>
          <div className="mt-20 flex flex-wrap justify-between gap-3 pt-6" style={{ borderTop: `1px solid ${C.hairline}` }}>
            <Mono>© 2026 Umair Ahmad</Mono>
            <Mono>UA.SYS v2.0 — designed &amp; built by hand · Lahore, PK</Mono>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
