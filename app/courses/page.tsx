"use client";
import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ChevronRight, Clock, Users, Terminal, AlertTriangle } from "lucide-react";
import Link from "next/link";

const cats = ["Barchasi","Boshlang'ich","O'rta","Yuqori","Maxsus"];
const courses = [
  { id:1, level:"Boshlang'ich", title:"Red Team Foundations", sub:"Kiberhujum asoslari", dur:"8 hafta", hrs:"120 soat", stu:"234", price:"1,500,000", badge:"HOT", bCol:"#f97316", topics:["Linux & Kali Linux","Networking","Reconnaissance","Nmap scanning","Metasploit kirish","CTF mashg'ulotlar"], certs:["eJPT"], desc:"Kiberxavfsizlik sohasiga yangi kirishayotganlar uchun to'liq amaliy kurs." },
  { id:2, level:"O'rta", title:"Network Exploitation", sub:"Tarmoq ekspluatatsiyasi", dur:"10 hafta", hrs:"150 soat", stu:"187", price:"2,200,000", badge:"POPULAR", bCol:"#3b82f6", topics:["Active Directory","Privilege Escalation","Lateral Movement","Post-Exploitation","Pivoting","BloodHound"], certs:["PNPT","OSCP prep"], desc:"Korporativ tarmoqlarga kirib borish va AD muhitini ekspluatatsiya texnikalar." },
  { id:3, level:"O'rta", title:"Web App Hacking", sub:"Veb ilovalar buzish", dur:"8 hafta", hrs:"120 soat", stu:"312", price:"1,900,000", badge:"NEW", bCol:"#22c55e", topics:["OWASP Top 10","SQL Injection","XSS & CSRF","SSRF & XXE","API Security","Burp Suite Pro"], certs:["BSCP"], desc:"Zamonaviy veb ilovalar va APIlarning zaifliklarini topish san'ati." },
  { id:4, level:"Yuqori", title:"Advanced Red Team Ops", sub:"Ilg'or operatsiyalar", dur:"12 hafta", hrs:"200 soat", stu:"89", price:"3,500,000", badge:"ELITE", bCol:"#C8102E", topics:["APT Simulation","Cobalt Strike C2","Custom Malware","EDR/AV Evasion","OPSEC","Full Campaign"], certs:["CRTO","OSEP prep"], desc:"Professional Red Team operatsiyalari. PNPT yoki OSCP egalari uchun." },
  { id:5, level:"O'rta", title:"Social Engineering", sub:"Ijtimoiy muhandislik", dur:"6 hafta", hrs:"90 soat", stu:"156", price:"1,400,000", badge:"UNIQUE", bCol:"#a855f7", topics:["Phishing kampaniyalar","Vishing texnikalar","Physical Pentest","Pretexting","GoPhish","Psixologik ta'sir"], certs:["SE Certificate"], desc:"Insoniy zaifliklarni topish va simulyatsiya qilish." },
  { id:6, level:"Yuqori", title:"Malware Analysis", sub:"Zararli dasturlar tahlili", dur:"10 hafta", hrs:"160 soat", stu:"67", price:"2,800,000", badge:"PRO", bCol:"#eab308", topics:["Static & Dynamic","Reverse Engineering","Assembly x86/64","IDA Pro & Ghidra","Sandbox evasion","Threat Intel"], certs:["GREM prep"], desc:"Real malware namunalarini tahlil qilish va reverse engineering." },
  { id:7, level:"Maxsus", title:"OSCP Tayyorgarlik", sub:"Offsec sertifikat kursi", dur:"16 hafta", hrs:"240 soat", stu:"145", price:"4,000,000", badge:"INTENSIVE", bCol:"#f97316", topics:["TJNull ro'yxati","Buffer Overflow","AD Advanced","Report yozish","Exam simulation","1:1 mentoring"], certs:["OSCP"], desc:"87% o'tish darajasi. Topmasangiz pul qaytariladi kafolati bilan." },
  { id:8, level:"Maxsus", title:"Hardware Hacking", sub:"Qurilma buzish", dur:"8 hafta", hrs:"100 soat", stu:"43", price:"2,500,000", badge:"RARE", bCol:"#06b6d4", topics:["IoT Security","UART, JTAG, SPI","Firmware Extract","Radio Hacking SDR","RFID/NFC Clone","Embedded Systems"], certs:["IoT Certificate"], desc:"Fizik qurilmalar va IoT tizimlarni sinash. O'zbekistonda noyob kurs." },
];

export default function CoursesPage() {
  useScrollReveal();
  const [cat, setCat] = useState("Barchasi");
  const filtered = cat === "Barchasi" ? courses : courses.filter(c => c.level === cat);

  return (
    <>
      <section style={{ paddingTop: 140, paddingBottom: 60, paddingLeft: 24, paddingRight: 24, position: "relative", overflow: "hidden", background: "var(--ink)" }}>
        <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
          <div className="sr"><p className="slabel" style={{ marginBottom: 14 }}>TA'LIM DASTURLARI</p></div>
          <div className="sr" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 16, transitionDelay: "80ms" }}>
            <h1 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", lineHeight: 0.9 }}>
              <span style={{ display: "block", fontSize: "clamp(3.5rem,8vw,8rem)", color: "white" }}>BARCHA</span>
              <span style={{ display: "block", fontSize: "clamp(3.5rem,8vw,8rem)", color: "var(--red)" }} className="glow">KURSLAR</span>
            </h1>
            <p style={{ color: "var(--ash-dim)", maxWidth: 360, lineHeight: 1.7 }}>Boshlang'ichdan yuqori darajagacha. Har bir kurs amaliy laboratoriya bilan.</p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <div style={{ position: "sticky", top: 60, zIndex: 30, background: "rgba(5,5,8,0.95)", backdropFilter: "blur(24px)", borderTop: "1px solid rgba(200,16,46,0.1)", borderBottom: "1px solid rgba(200,16,46,0.1)", padding: "14px 24px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", gap: 10, overflowX: "auto", alignItems: "center" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className="font-m"
              style={{
                padding: "8px 18px", borderRadius: 6, fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase",
                border: `1px solid ${cat===c?"var(--red)":"rgba(200,16,46,0.15)"}`,
                background: cat===c?"var(--red)":"transparent",
                color: cat===c?"white":"var(--ash-dim)",
                transition: "all 0.25s", whiteSpace: "nowrap", cursor: "none",
              }}>
              {c}
            </button>
          ))}
          <span className="font-m" style={{ marginLeft: "auto", fontSize: "0.62rem", color: "#444", whiteSpace: "nowrap" }}>{filtered.length} kurs</span>
        </div>
      </div>

      <section style={{ padding: "48px 24px 80px", background: "var(--ink)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }} className="grid-bg" />
        <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
          {filtered.map((c, i) => (
            <div key={c.id} className="card sr" style={{ borderRadius: 14, overflow: "hidden", display: "flex", flexDirection: "column", transitionDelay: `${i*50}ms` }}>
              <div style={{ height: 2, background: `linear-gradient(90deg, transparent, ${c.bCol}, transparent)` }} />
              <div style={{ padding: 24, flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
                  <span className="font-m" style={{ fontSize: "0.58rem", color: "var(--ash-dim)", letterSpacing: "0.2em" }}>{c.level}</span>
                  <span className="font-m" style={{ fontSize: "0.58rem", color: c.bCol, border: `1px solid ${c.bCol}40`, background: `${c.bCol}12`, padding: "2px 8px", borderRadius: 4 }}>{c.badge}</span>
                </div>
                <h3 className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "1.6rem", color: "white", letterSpacing: "0.05em", marginBottom: 4 }}>{c.title}</h3>
                <p style={{ color: "#444", fontSize: "0.75rem", marginBottom: 14 }}>{c.sub}</p>
                <p style={{ color: "var(--ash-dim)", fontSize: "0.82rem", lineHeight: 1.7, marginBottom: 18, flex: 1 }}>{c.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 18 }}>
                  {c.topics.map(t => (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.78rem", color: "#888899" }}>
                      <ChevronRight size={9} style={{ color: "var(--red)", flexShrink: 0 }} />{t}
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 18 }}>
                  {c.certs.map(cert => <span key={cert} className="font-m" style={{ fontSize: "0.58rem", background: "rgba(200,16,46,0.06)", color: "var(--red)", border: "1px solid rgba(200,16,46,0.2)", padding: "2px 8px", borderRadius: 4 }}>{cert}</span>)}
                </div>
                <div style={{ display: "flex", gap: 16, paddingTop: 16, borderTop: "1px solid var(--ink-700)", marginBottom: 18 }} className="font-m">
                  <span style={{ fontSize: "0.6rem", color: "#555", display: "flex", alignItems: "center", gap: 5 }}><Clock size={10} style={{ color: "var(--red)" }} />{c.dur}</span>
                  <span style={{ fontSize: "0.6rem", color: "#555", display: "flex", alignItems: "center", gap: 5 }}><Terminal size={10} style={{ color: "var(--red)" }} />{c.hrs}</span>
                  <span style={{ fontSize: "0.6rem", color: "#555", display: "flex", alignItems: "center", gap: 5 }}><Users size={10} style={{ color: "var(--red)" }} />{c.stu}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <div className="font-d" style={{ fontFamily: "'Bebas Neue',Impact,sans-serif", fontSize: "1.5rem", color: "var(--red)" }}>{c.price} UZS</div>
                    <div className="font-m" style={{ fontSize: "0.55rem", color: "#444" }}>/ kurs</div>
                  </div>
                  <Link href="/contact" className="btn-red" style={{ padding: "9px 18px", borderRadius: 7, fontSize: 11, textDecoration: "none", cursor: "none" }}>Yozilish</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: "40px 24px", background: "var(--ink-900)", borderTop: "1px solid rgba(200,16,46,0.1)" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", display: "flex", gap: 16, background: "rgba(200,16,46,0.04)", border: "1px solid rgba(200,16,46,0.15)", borderRadius: 12, padding: "20px 24px" }}>
          <AlertTriangle size={16} style={{ color: "var(--red)", flexShrink: 0, marginTop: 2 }} />
          <p style={{ color: "var(--ash-dim)", fontSize: "0.82rem", lineHeight: 1.7 }}>
            Barcha texnikalar faqat <strong style={{ color: "white" }}>qonuniy va ruxsat etilgan</strong> muhitlarda qo'llanilishi kerak. Har bir talabamiz etika kodeksiga imzo chekadi.
          </p>
        </div>
      </section>
    </>
  );
}
