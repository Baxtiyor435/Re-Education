"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ChevronRight, Eye, Lock, Radar, Shield, Sparkles, Terminal, Zap, Phone, Send, Newspaper } from "lucide-react";
import Interactive3DLogo from "@/components/Interactive3DLogo";
import InfoModal from "@/components/InfoModal";
import { useParticles, useScrollReveal } from "@/hooks/useScrollReveal";

const FEATURE_CARDS = [
  { icon: Radar, title: "Red Team Metodologiyasi", desc: "Haqiqiy hujumchilar uslubida tizimlarni tushunish, risklarni ko‘rish va himoyani kuchaytirish." },
  { icon: Terminal, title: "Amaliy Laboratoriya", desc: "Nazariya quruq qolmaydi: real ssenariylar, mashqlar va nazoratli lab muhitida amaliyot." },
  { icon: Shield, title: "Xalqaro Sertifikatlar", desc: "CEH, PNPT, CRTO va OSCP kabi yo‘nalishlar uchun poydevor va tayyorgarlik madaniyati." },
  { icon: Eye, title: "Threat Intelligence", desc: "Zamonaviy tahdidlar, APT guruhlarining uslublari va xavfni oldindan ko‘rish fikrlashi." },
  { icon: Lock, title: "Etika va Qonuniylik", desc: "Barcha texnikalar faqat ruxsatli, xavfsiz va professional muhitda o‘rganiladi." },
  { icon: Zap, title: "Kuchli Mindset", desc: "Maqsad shunchaki tool ishlatish emas — tahlil qilish, hisobot berish va himoya fikrini qurish." },
];

const PROCESS_STEPS = [
  { n: "01", title: "Ariza Qoldiring", desc: "Telegram yoki sayt orqali menejerimiz bilan bog‘laning." },
  { n: "02", title: "Daraja Aniqlash", desc: "Boshlang‘ich bilim darajangizni aniqlaymiz va mos yo‘l tavsiya qilamiz." },
  { n: "03", title: "Ta’lim Jarayoni", desc: "Amaliy mashg‘ulotlar, real ssenariylar va mentor yordami." },
  { n: "04", title: "Natija", desc: "Portfolio, sertifikat yo‘nalishi va keyingi karera qadamlari." },
];

const STACK = ["Web Security", "Network Basics", "Linux", "OSINT", "Burp Suite", "Nmap", "Reporting", "Threat Thinking", "Lab Practice", "Defense Mindset"];

const CONTACT_ITEMS = [
  { Icon: Phone, label: "Telefon", val: "+998 70 105 18 38", href: "tel:+998701051838" },
  { Icon: Send, label: "Admin", val: "@alliance_admin", href: "https://t.me/alliance_admin" },
  { Icon: Send, label: "Kanal", val: "@alliance_sec", href: "https://t.me/alliance_sec" },
  { Icon: Newspaper, label: "Yangiliklar", val: "@alliancesec_news", href: "https://t.me/alliancesec_news" },
];

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : (window.scrollY / max) * 100);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div style={{ position: "fixed", top: 0, left: 0, height: 2, width: `${progress}%`, background: "linear-gradient(90deg,#8B0000,#C8102E,#FF1A3C)", zIndex: 99999, boxShadow: "0 0 18px rgba(200,16,46,.8)" }} />;
}

function MagneticCard({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="sr premium-card" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}


const FLOW_STEPS = [
  { n: "01", title: "Recon", desc: "Scroll qilganda sahna qotib turadi: avval maqsad, kontekst va risklar aniqlanadi.", code: "> scan mindset\n> map assets\n> detect weak points", stat: "MAP" },
  { n: "02", title: "Analyze", desc: "Keyingi scroll’da interfeys o‘zgaradi: zaiflik sababi, ta’siri va himoya yo‘li ajratiladi.", code: "> inspect behavior\n> validate safely\n> document proof", stat: "TRACE" },
  { n: "03", title: "Practice", desc: "Amaliy muhitda xavfsiz sinov: ko‘r, tushun, qayta bajar va hisobot qil.", code: "> lab ready\n> execute ethically\n> report clearly", stat: "LAB" },
  { n: "04", title: "Protect", desc: "Oxirida fokus himoyaga qaytadi: cyber madaniyat, mas’uliyat va professional yondashuv.", code: "> patch thinking\n> reduce risk\n> protect first", stat: "SAFE" },
];

function PinnedSecurityFlow() {
  const ref = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const next = Math.min(1, Math.max(0, -rect.top / Math.max(total, 1)));
      setProgress(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const active = Math.min(FLOW_STEPS.length - 1, Math.floor(progress * FLOW_STEPS.length));
  const step = FLOW_STEPS[active];
  const local = (progress * (FLOW_STEPS.length - 1)) % 1;

  return (
    <section id="security-flow" ref={ref} className="pinned-flow">
      <div className="pinned-inner">
        <div className="flow-bg-pulse" style={{ transform: `scale(${1 + progress * 0.26}) rotate(${progress * 18}deg)` }} />
        <div className="flow-copy">
          <p className="slabel">APPLE STYLE SCROLL</p>
          <h2 className="font-d">Ekran qotadi. Hikoya o'zgaradi.</h2>
          <p>Pastga scroll qiling — sahifa darrov tushib ketmaydi. Harakat ichida text, terminal va vizual kartalar almashadi.</p>
          <div className="flow-dots">
            {FLOW_STEPS.map((x, i) => <span key={x.n} className={i <= active ? "on" : ""} />)}
          </div>
        </div>
        <div className="flow-stage">
          <div className="flow-card-main" key={step.n}>
            <span>{step.n}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
          <div className="flow-terminal" style={{ transform: `translateY(${(local - 0.5) * -20}px)` }}>
            <div><i /> <i /> <i /></div>
            {step.code.split("\n").map((line) => <p key={line}>{line}</p>)}
          </div>
          <div className="flow-orbit" style={{ transform: `rotate(${progress * 360}deg)` }}>
            <b>{step.stat}</b>
          </div>
          <div className="flow-meter"><span style={{ width: `${progress * 100}%` }} /></div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  useScrollReveal();
  useParticles("particle-zone");
  const [infoOpen, setInfoOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onMouse = (e: MouseEvent) => setMouse({ x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 });
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouse, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("mousemove", onMouse); };
  }, []);

  const heroWords = useMemo(() => ["YANGI", "AVLOD", "CYBER", "MARKAZ"], []);

  return (
    <>
      <ScrollProgress />
      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />

      <section className="hero-premium">
        <div className="hero-grid" />
        <div id="particle-zone" style={{ position: "absolute", inset: 0, overflow: "hidden" }} />
        <div className="hero-orb hero-orb-one" style={{ transform: `translate(${mouse.x * -35}px, ${mouse.y * -25 + scrollY * 0.05}px)` }} />
        <div className="hero-orb hero-orb-two" style={{ transform: `translate(${mouse.x * 25}px, ${mouse.y * 20}px)` }} />

        <div className="hero-shell">
          <div className="hero-copy">
            <div className="sr hero-badge"><Sparkles size={14} /> ALLIANCE SEC — NEW GENERATION SECURITY</div>
            <h1>
              {heroWords.map((word, i) => <span key={word} className="hero-line" style={{ animationDelay: `${i * 120}ms` }}>{word}</span>)}
            </h1>
            <p className="sr hero-sub" style={{ transitionDelay: "260ms" }}>
              Biz hali yangi markazmiz. Shuning uchun va'dadan ko'ra sifat, tartib va kuchli amaliy muhit qurishga fokus qilyapmiz.
            </p>
            <div className="sr hero-actions" style={{ transitionDelay: "420ms" }}>
              <button onClick={() => setInfoOpen(true)} className="btn-red" style={{ padding: "15px 28px", borderRadius: 999, cursor: "none" }}>Bog'lanish</button>
              <Link href="#experience" className="btn-ghost" style={{ padding: "15px 28px", borderRadius: 999, textDecoration: "none", cursor: "none", display: "inline-flex", alignItems: "center", gap: 8 }}>Ko'rish <ChevronRight size={16} /></Link>
            </div>
          </div>

          <div className="sr hero-device" style={{ transform: `translateY(${scrollY * 0.035}px) rotateX(${mouse.y * 5}deg) rotateY(${mouse.x * -8}deg)` }}>
            <div className="device-glow" />
            <div className="device-top"><span /> <span /> <span /></div>
            <div className="device-logo"><Interactive3DLogo size={190} className="hero-3d-logo" /></div>
            <div className="device-title">SECURITY OPS</div>
            <div className="device-terminal">
              <p>&gt; initializing alliance-sec</p>
              <p>&gt; loading ethical workflow</p>
              <p>&gt; lab environment: ready</p>
              <p className="tcursor">&gt; mindset: protect first</p>
            </div>
          </div>
        </div>

        <a href="#experience" className="scroll-cue"><ArrowDown size={18} /></a>
      </section>

      <section id="experience" className="apple-section">
        <div className="section-head sr">
          <p className="slabel">PREMIUM EXPERIENCE</p>
          <h2 className="font-d">Yangi markaz. Jiddiy yondashuv.</h2>
          <p>Kurslar ro'yxati va katta va'dalar o'rniga — kuchli atmosfera, tartibli o'rganish va real cybersecurity mindset.</p>
        </div>

        <div className="process-flow sr">
          <p className="slabel">O‘QISH JARAYONI</p>
          <div className="process-line" />
          <div className="process-grid">
            {PROCESS_STEPS.map((step, i) => (
              <div className="process-step" style={{ transitionDelay: `${i * 120}ms` }} key={step.n}>
                <div className="process-num">{step.n}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="feature-grid">
          {FEATURE_CARDS.map((p, i) => (
            <MagneticCard key={p.title} delay={i * 90}>
              <p.icon size={30} />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </MagneticCard>
          ))}
        </div>
      </section>

      <PinnedSecurityFlow />

      <section className="marquee-section">
        <div className="marquee-wrap">
          <div className="marquee premium-marquee">{[...STACK, ...STACK].map((x, i) => <span key={i}>{x}</span>)}</div>
        </div>
        <div className="marquee-wrap muted">
          <div className="marquee-rev premium-marquee">{[...STACK, ...STACK].map((x, i) => <span key={i}>{x}</span>)}</div>
        </div>
      </section>

      <section id="contact" className="contact-premium">
        <div className="sr contact-glass">
          <p className="slabel">START</p>
          <h2 className="font-d">Alliance Sec bilan bog'laning</h2>
          <p>Markaz yangi, lekin yondashuvimiz jiddiy: savollaringiz bo'lsa, bevosita yozing.</p>
          <div className="contact-grid">
            {CONTACT_ITEMS.map(({ Icon, label, val, href }) => (
              <a href={href} key={label} target={href.startsWith("http") ? "_blank" : undefined} className="contact-chip">
                <Icon size={18} /><span>{label}</span><b>{val}</b>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
