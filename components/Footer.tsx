"use client";
import Link from "next/link";
import Interactive3DLogo from "./Interactive3DLogo";
import { Phone, Send, Newspaper, MapPin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{ background: "var(--ink-900)", borderTop: "1px solid rgba(200,16,46,0.1)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "64px 24px 32px", position: "relative" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <Interactive3DLogo size={54} />
              <div>
                <div className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "1.5rem", letterSpacing: "0.12em", color: "white" }}>ALLIANCE</div>
                <div className="font-m" style={{ fontSize: "0.55rem", letterSpacing: "0.45em", color: "var(--red)" }}>SEC</div>
              </div>
            </div>
            <p style={{ color: "var(--ash-dim)", fontSize: 13, lineHeight: 1.7 }}>O'rta Osiyodagi eng professional Red Team kibertahdid ta'lim markazi.</p>
          </div>

          <div>
            <p className="slabel" style={{ marginBottom: 20 }}>Sahifalar</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[["/" , "Bosh Sahifa"],["/about","Biz Haqimizda"],["/contact","Bog'lanish"]].map(([h,l]) => (
                <Link key={h} href={h} style={{ color: "var(--ash-dim)", fontSize: 13, textDecoration: "none", transition: "color 0.2s", cursor: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "white")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ash-dim)")}>{l}</Link>
              ))}
            </div>
          </div>

          <div>
            <p className="slabel" style={{ marginBottom: 20 }}>Yo'nalishlar</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {["Red Team Foundations","Network Exploitation","Web App Hacking","Advanced Red Team","Social Engineering","Malware Analysis"].map(c => (
                <Link key={c} href="/about" style={{ color: "var(--ash-dim)", fontSize: 13, textDecoration: "none", transition: "color 0.2s", cursor: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "white")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ash-dim)")}>{c}</Link>
              ))}
            </div>
          </div>

          <div>
            <p className="slabel" style={{ marginBottom: 20 }}>Aloqa</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { Icon: Phone, val: "+998 70 105 18 38", href: "tel:+998701051838" },
                { Icon: Send, val: "@alliance_admin", href: "https://t.me/alliance_admin" },
                { Icon: Send, val: "@alliance_sec", href: "https://t.me/alliance_sec" },
                { Icon: Newspaper, val: "@alliancesec_news", href: "https://t.me/alliancesec_news" },
                { Icon: MapPin, val: "Toshkent, IT Park", href: "#" },
              ].map(({ Icon, val, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ash-dim)", fontSize: 13, textDecoration: "none", transition: "color 0.2s", cursor: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "white")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--ash-dim)")}>
                  <Icon size={13} style={{ color: "var(--red)", flexShrink: 0 }} />{val}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="divider" style={{ marginBottom: 24 }} />
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
          <p className="font-m" style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.15em" }}>© 2024 ALLIANCE SEC. BARCHA HUQUQLAR HIMOYALANGAN.</p>
          <p className="font-m" style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.18)", letterSpacing: "0.15em" }}>TOSHKENT, O'ZBEKISTON</p>
        </div>
      </div>
    </footer>
  );
}
