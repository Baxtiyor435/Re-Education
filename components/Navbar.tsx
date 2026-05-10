"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Interactive3DLogo from "./Interactive3DLogo";
import SearchOverlay from "./SearchOverlay";
import InfoModal from "./InfoModal";

const links = [
  { href: "/", label: "Bosh Sahifa" },
  { href: "/about", label: "Biz Haqimizda" },
  { href: "/contact", label: "Bog'lanish" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); } };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", fn); window.removeEventListener("keydown", onKey); };
  }, []);

  return (
    <>
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <InfoModal open={infoOpen} onClose={() => setInfoOpen(false)} />

      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "py-3 bg-[#050508]/92 backdrop-blur-2xl border-b border-[#C8102E]/10" : "py-6 bg-transparent"}`}>
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", cursor: "none" }}>
            <div style={{ transition: "transform 0.3s" }} className="eagle-pulse">
              <Interactive3DLogo size={scrolled ? 42 : 52} />
            </div>
            <div style={{ lineHeight: 1 }}>
              <div className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: scrolled ? "1.4rem" : "1.6rem", letterSpacing: "0.12em", color: "white", transition: "font-size 0.3s" }}>ALLIANCE</div>
              <div className="font-m" style={{ fontSize: "0.6rem", letterSpacing: "0.45em", color: "var(--red)" }}>SEC</div>
            </div>
          </Link>

          {/* Desktop */}
          <div style={{ display: "flex", alignItems: "center", gap: 36 }} className="hidden-mobile">
            {links.map(l => (
              <Link key={l.href} href={l.href} className={`navlink ${pathname === l.href ? "active" : ""}`}
                style={{ color: pathname === l.href ? "white" : "var(--ash-dim)", textDecoration: "none", cursor: "none" }}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {/* Search */}
            <button onClick={() => setSearchOpen(true)}
              className="search-trigger"
              style={{
                background: "rgba(200,16,46,0.06)", border: "1px solid rgba(200,16,46,0.15)",
                borderRadius: 8, padding: "8px 14px", cursor: "none",
                display: "flex", alignItems: "center", gap: 8, color: "var(--ash-dim)",
                fontSize: 13, transition: "all 0.3s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(200,16,46,0.5)"; (e.currentTarget as HTMLButtonElement).style.color = "white"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(200,16,46,0.15)"; (e.currentTarget as HTMLButtonElement).style.color = "var(--ash-dim)"; }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M16.5 16.5 L21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <span style={{ display: "none" }} className="show-md">Qidirish</span>
              <span className="font-m show-md" style={{ fontSize: "0.6rem", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>⌘K</span>
            </button>

            {/* Ma'lumot olish */}
            <button onClick={() => setInfoOpen(true)}
              className="btn-red"
              style={{ padding: "9px 18px", borderRadius: 8, fontSize: 12, cursor: "none" }}
            >
              Ma'lumot Olish
            </button>

            {/* Mobile burger */}
            <button onClick={() => setMobileOpen(!mobileOpen)} style={{ background: "none", border: "none", cursor: "none", color: "white", padding: 4 }} className="show-mobile">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 40, background: "rgba(5,5,8,0.98)",
        backdropFilter: "blur(24px)", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 40,
        transition: "opacity 0.5s, transform 0.5s",
        opacity: mobileOpen ? 1 : 0, pointerEvents: mobileOpen ? "all" : "none",
        transform: mobileOpen ? "none" : "scale(0.97)",
      }}>
        {links.map((l, i) => (
          <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
            className="font-d"
            style={{
              fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "3.5rem",
              color: pathname === l.href ? "var(--red)" : "white",
              textDecoration: "none", cursor: "none", letterSpacing: "0.05em",
              transition: "color 0.3s",
            }}>
            {l.label}
          </Link>
        ))}
        <button onClick={() => { setMobileOpen(false); setInfoOpen(true); }} className="btn-red" style={{ padding: "14px 36px", borderRadius: 8, fontSize: 14, cursor: "none", marginTop: 8 }}>
          Ma'lumot Olish
        </button>
      </div>

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display:flex!important; } .show-mobile { display:none!important; } .show-md { display:inline!important; } }
        @media (max-width: 767px) { .hidden-mobile { display:none!important; } .show-mobile { display:flex!important; } .show-md { display:none!important; } }
      `}</style>
    </>
  );
}
