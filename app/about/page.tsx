"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Shield, Target, Users, Globe, Eye, ChevronRight } from "lucide-react";
import Interactive3DLogo from "@/components/Interactive3DLogo";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const team = [
  { initials:"AP", name:"Aleksandr Petrov", role:"CEO / Bosh Instruktor", certs:["OSCP","CEH","CISSP"], exp:"12+ yil", bio:"Sobiq davlat kiber xavfsizlik bo'limi xodimi. NATO va Europol bilan hamkorlik." },
  { initials:"DY", name:"Dilnoza Yusupova", role:"Red Team Lead", certs:["PNPT","CRTO","eJPT"], exp:"8+ yil", bio:"O'zbekistondagi yirik banklarning penetration testing auditini o'tkazgan." },
  { initials:"BT", name:"Bobur Toshmatov", role:"Malware Analyst", certs:["GREM","CEH","OSCP"], exp:"10+ yil", bio:"Zamonaviy APT guruhlarining taktikalarini tadqiq qilish bo'yicha ekspert." },
  { initials:"KR", name:"Kamola Rashidova", role:"Social Engineering Expert", certs:["CEH","PNPT"], exp:"6+ yil", bio:"Phishing kampaniyalari va ijtimoiy muhandislik simulyatsiyasi mutaxassisi." },
];


export default function AboutPage() {
  useScrollReveal();
  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: 140, paddingBottom: 80, paddingLeft: 24, paddingRight: 24, position: "relative", overflow: "hidden", background: "var(--ink)" }}>
        <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
        <div style={{ position: "absolute", right: 0, top: 0, width: 500, height: "100%", background: "radial-gradient(ellipse at top right, rgba(200,16,46,0.08) 0%, transparent 60%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="sr" style={{ marginBottom: 8 }}><p className="slabel">BIZ HAQIMIZDA</p></div>
          <h1 className="font-d sr" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", lineHeight: 0.9, transitionDelay: "100ms" }}>
            <span style={{ display: "block", fontSize: "clamp(3.5rem,8vw,8rem)", color: "white" }}>KIBERHAVFSIZLIK</span>
            <span style={{ display: "block", fontSize: "clamp(3.5rem,8vw,8rem)", color: "var(--red)" }} className="glow">ELITASINI</span>
            <span style={{ display: "block", fontSize: "clamp(3.5rem,8vw,8rem)", color: "white" }}>TAYYORLAYMIZ</span>
          </h1>
        </div>
      </section>

      <div className="divider" />

      {/* MISSION */}
      <section style={{ padding: "112px 24px", background: "var(--ink-900)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div className="sr left" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div className="float" style={{ marginBottom: 32 }}>
              <Interactive3DLogo size={230} className="hero-3d-logo" />
            </div>
            <p className="slabel" style={{ marginBottom: 10 }}>BURGUT RAMZI</p>
            <h2 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "2.5rem", color: "white", marginBottom: 16, letterSpacing: "0.05em" }}>OZODLIK VA KO'RISH</h2>
            <p style={{ color: "var(--ash-dim)", lineHeight: 1.7, marginBottom: 12 }}>Burgut — keskinlik va o'tkir ko'rish ramzi. Red Team operatori tizimni kengroq ko'radi, zaifliklarni boshqalardan oldin topadi.</p>
            <p style={{ color: "var(--ash-dim)", lineHeight: 1.7 }}>Alliance Sec logotipidagi burgut bizning bitiruvchilarimizning professional imkoniyatlarini ifodalaydi.</p>
          </div>
          <div className="sr right" style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { icon: Eye, t:"Missiyamiz", d:"O'zbekiston va Markaziy Osiyoda dunyodagi eng yaxshi Red Team mutaxassislarini tayyorlash." },
              { icon: Target, t:"Maqsadimiz", d:"2030-yilga qadar 2000+ sertifikatlangan kibermutaxassisni mehnat bozoriga chiqarish." },
              { icon: Shield, t:"Yondashuvimiz", d:"Hujumchi tafakkuri orqali mudofaani o'rgatamiz. Avval hujumni o'rganasiz." },
            ].map((item, i) => (
              <div key={i} className="card" style={{ borderRadius: 12, padding: "20px 24px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <div style={{ width: 36, height: 36, background: "rgba(200,16,46,0.08)", border: "1px solid rgba(200,16,46,0.2)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <item.icon size={16} style={{ color: "var(--red)" }} />
                  </div>
                  <h3 style={{ color: "white", fontWeight: 600 }}>{item.t}</h3>
                </div>
                <p style={{ color: "var(--ash-dim)", fontSize: "0.85rem", lineHeight: 1.7, paddingLeft: 48 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section style={{ padding: "112px 24px", background: "var(--ink)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="sr" style={{ textAlign: "center", marginBottom: 64 }}>
            <p className="slabel" style={{ marginBottom: 14 }}>MUTAXASSISLAR</p>
            <h2 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "clamp(3rem,6vw,5rem)", color: "white", letterSpacing: "0.05em" }}>BIZNING JAMOA</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
            {team.map((m, i) => (
              <div key={i} className="card sr" style={{ borderRadius: 14, overflow: "hidden", transitionDelay: `${i*90}ms` }}>
                <div style={{ height: 160, background: "linear-gradient(135deg, var(--ink-700), var(--ink-900))", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
                  <span className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "5rem", color: "rgba(200,16,46,0.15)", userSelect: "none" }}>{m.initials}</span>
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, var(--ink-900), transparent 60%)" }} />
                </div>
                <div style={{ padding: 20 }}>
                  <h3 style={{ color: "white", fontWeight: 600, marginBottom: 2 }}>{m.name}</h3>
                  <p className="font-m" style={{ color: "var(--red)", fontSize: "0.65rem", marginBottom: 12, letterSpacing: "0.1em" }}>{m.role}</p>
                  <p style={{ color: "var(--ash-dim)", fontSize: "0.78rem", lineHeight: 1.6, marginBottom: 14 }}>{m.bio}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 }}>
                    {m.certs.map(c => <span key={c} className="font-m" style={{ fontSize: "0.58rem", background: "rgba(200,16,46,0.08)", color: "var(--red)", border: "1px solid rgba(200,16,46,0.2)", padding: "2px 7px", borderRadius: 4 }}>{c}</span>)}
                  </div>
                  <p className="font-m" style={{ fontSize: "0.62rem", color: "#444" }}>{m.exp} tajriba</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 24px", background: "var(--ink)", textAlign: "center" }}>
        <div className="sr" style={{ maxWidth: 600, margin: "0 auto" }}>
          <h2 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "clamp(2.5rem,5vw,4rem)", color: "white", marginBottom: 24, letterSpacing: "0.05em" }}>JAMOAMIZGA QO'SHILING</h2>
          <Link href="/contact" className="btn-red" style={{ padding: "14px 36px", borderRadius: 8, fontSize: 13, display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none", cursor: "none" }}>
            Bog'lanish <ChevronRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
