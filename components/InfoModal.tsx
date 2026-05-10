"use client";
import { X, Phone, Send, Newspaper } from "lucide-react";

export default function InfoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`modal-overlay ${open ? "open" : ""}`} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-box">
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
          <div>
            <p className="slabel" style={{ marginBottom: 6 }}>ALLIANCE SEC</p>
            <h3 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "2rem", color: "white", letterSpacing: "0.05em" }}>MA'LUMOT OLISH</h3>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "none", color: "rgba(255,255,255,0.4)", padding: 8 }}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
          {[
            { icon: Phone, label: "Telefon raqam", value: "+998 70 105 18 38", href: "tel:+998701051838", color: "#25D366" },
            { icon: Send, label: "Telegram admin", value: "@alliance_admin", href: "https://t.me/alliance_admin", color: "#229ED9" },
            { icon: Send, label: "Rasmiy kanal", value: "@alliance_sec", href: "https://t.me/alliance_sec", color: "#229ED9" },
            { icon: Newspaper, label: "Yangiliklar kanali", value: "@alliancesec_news", href: "https://t.me/alliancesec_news", color: "#FF6B35" },
          ].map((item, i) => (
            <a key={i} href={item.href} target="_blank" rel="noopener noreferrer"
              className="info-box"
              style={{
                display: "flex", alignItems: "center", gap: 16,
                padding: "16px 20px", borderRadius: 10, textDecoration: "none",
                cursor: "none",
              }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${item.color}18`, border: `1px solid ${item.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <div>
                <div className="font-m" style={{ fontSize: "0.65rem", color: "rgba(200,16,46,0.7)", letterSpacing: "0.2em", marginBottom: 2 }}>{item.label.toUpperCase()}</div>
                <div style={{ color: "white", fontSize: "0.95rem", fontWeight: 500 }}>{item.value}</div>
              </div>
              <svg style={{ marginLeft: "auto", color: "rgba(255,255,255,0.2)" }} width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M7 17 L17 7 M17 7 H9 M17 7 V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>

        <p className="font-m" style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.2)", letterSpacing: "0.15em", textAlign: "center" }}>
          TOSHKENT, O'ZBEKISTON &nbsp;·&nbsp; 24/7 ONLINE
        </p>
      </div>
    </div>
  );
}
