"use client";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, X } from "lucide-react";

const SEARCH_ITEMS = [
  { title: "Bosh sahifa", desc: "Alliance Sec asosiy sahifasi", href: "/" },
  { title: "Premium Experience", desc: "Apple-style pinned scroll animatsiya", href: "/#experience" },
  { title: "Security Flow", desc: "Ekran qotib turadigan scroll sahna", href: "/#security-flow" },
  { title: "Foundation", desc: "Markaz qadriyatlari va yondashuv", href: "/#foundation" },
  { title: "Bog'lanish", desc: "Telefon va Telegram orqali aloqa", href: "/#contact" },
  { title: "Biz haqimizda", desc: "Alliance Sec haqida qisqa ma'lumot", href: "/about" },
];

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [val, setVal] = useState("");
  const filtered = useMemo(() => {
    const q = val.trim().toLowerCase();
    if (!q) return SEARCH_ITEMS;
    return SEARCH_ITEMS.filter((s) => `${s.title} ${s.desc}`.toLowerCase().includes(q));
  }, [val]);

  const go = (href: string) => {
    onClose();
    setVal("");
    window.location.href = href;
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); setVal(""); }
      if (e.key === "Enter" && open && filtered[0]) go(filtered[0].href);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, open, filtered]);

  useEffect(() => {
    if (open) setTimeout(() => (document.getElementById("search-inp") as HTMLInputElement)?.focus(), 100);
  }, [open]);

  return (
    <div className={`search-overlay ${open ? "open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) { onClose(); setVal(""); } }}>
      <div className="search-box">
        <div className="search-row">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ color: "rgba(200,16,46,0.8)", flexShrink: 0 }}>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M16.5 16.5 L21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input id="search-inp" value={val} onChange={(e) => setVal(e.target.value)} className="search-input" placeholder="Nimani qidiramiz?" />
          <button onClick={() => { onClose(); setVal(""); }} className="search-close"><X size={20} /></button>
        </div>
        <p className="search-hint">Enter — ochish · ESC — yopish</p>
        <div className="search-results">
          {filtered.length ? filtered.map((s) => (
            <button key={s.href} onClick={() => go(s.href)} className="search-result">
              <span><b>{s.title}</b><small>{s.desc}</small></span>
              <ArrowRight size={16} />
            </button>
          )) : <div className="search-empty">Hech narsa topilmadi</div>}
        </div>
      </div>
    </div>
  );
}
