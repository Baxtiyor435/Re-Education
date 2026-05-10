"use client";
import { useState } from "react";
import { Phone, Send, Newspaper, MapPin, Mail, X, CheckCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FAQS = [
  {q:"Boshlash uchun qanday talab bor?",a:"Boshlash uchun kompyuter savodxonligi, qiziqish va muntazam amaliyotga tayyorlik kerak."},
  {q:"Mashg'ulotlar qayerda bo'ladi?",a:"Format va joylashuv bo'yicha aniq ma'lumot uchun admin bilan bog'laning."},
  {q:"To'lov qanday amalga oshiriladi?",a:"Payme, Click va bank o'tkazma orqali to'lov qabul qilinadi. To'lov bo'yicha ma'lumotni admin orqali olishingiz mumkin."},
  {q:"Sertifikat beriladimi?",a:"Bu bo'yicha eng aniq ma'lumotni admin orqali tekshirgan yaxshi."},
];

export default function ContactPage(){
  useScrollReveal();
  const [open,setOpen]=useState<number|null>(null);
  const SL={fontFamily:"'Share Tech Mono',monospace",fontSize:"0.68rem",letterSpacing:"0.3em",textTransform:"uppercase" as const,color:"#C8102E"};

  return(
    <>
      <section style={{paddingTop:140,paddingBottom:80,paddingLeft:40,paddingRight:40,background:"#050508",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(200,16,46,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(200,16,46,0.022) 1px,transparent 1px)",backgroundSize:"80px 80px"}}/>
        <div style={{maxWidth:1280,margin:"0 auto",position:"relative",textAlign:"center"}}>
          <div className="sr"><p style={{...SL,marginBottom:16}}>ALOQA</p></div>
          <h1 className="sr" style={{fontFamily:"'Bebas Neue',Impact,sans-serif",lineHeight:0.9,transitionDelay:"80ms"}}>
            <span style={{display:"block",fontSize:"clamp(3.5rem,8vw,8rem)",color:"white"}}>BOG'LANING</span>
            <span style={{display:"block",fontSize:"clamp(3.5rem,8vw,8rem)",color:"#C8102E",textShadow:"0 0 40px rgba(200,16,46,0.7)"}}>BIZ BILAN</span>
          </h1>
        </div>
      </section>

      <div style={{height:1,background:"linear-gradient(90deg,transparent,rgba(200,16,46,0.35),transparent)"}}/>

      <section style={{padding:"80px 40px",background:"#0A0A0F",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(200,16,46,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(200,16,46,0.018) 1px,transparent 1px)",backgroundSize:"80px 80px"}}/>
        <div style={{maxWidth:900,margin:"0 auto",position:"relative",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:16}}>
          {[
            {Icon:Phone,label:"Telefon",val:"+998 70 105 18 38",href:"tel:+998701051838",col:"#25D366"},
            {Icon:Send,label:"Telegram admin",val:"@alliance_admin",href:"https://t.me/alliance_admin",col:"#229ED9"},
            {Icon:Send,label:"Rasmiy kanal",val:"@alliance_sec",href:"https://t.me/alliance_sec",col:"#229ED9"},
            {Icon:Newspaper,label:"Yangiliklar",val:"@alliancesec_news",href:"https://t.me/alliancesec_news",col:"#FF6B35"},
          ].map(({Icon,label,val,href,col},i)=>(
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="sr"
              style={{display:"flex",alignItems:"center",gap:16,padding:"20px 24px",borderRadius:12,textDecoration:"none",cursor:"none",background:"linear-gradient(135deg,rgba(200,16,46,0.05),rgba(200,16,46,0.02))",border:"1px solid rgba(200,16,46,0.12)",transition:"all 0.4s",transitionDelay:`${i*80}ms`}}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(200,16,46,0.4)";(e.currentTarget as HTMLAnchorElement).style.background="linear-gradient(135deg,rgba(200,16,46,0.1),rgba(200,16,46,0.04))";}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(200,16,46,0.12)";(e.currentTarget as HTMLAnchorElement).style.background="linear-gradient(135deg,rgba(200,16,46,0.05),rgba(200,16,46,0.02))";}}>
              <div style={{width:44,height:44,borderRadius:10,background:`${col}15`,border:`1px solid ${col}30`,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                <Icon size={18} style={{color:col}}/>
              </div>
              <div>
                <div style={{fontFamily:"'Share Tech Mono',monospace",fontSize:"0.6rem",color:"rgba(255,255,255,0.25)",letterSpacing:"0.18em",marginBottom:3}}>{label.toUpperCase()}</div>
                <div style={{color:"white",fontSize:"0.9rem",fontWeight:500}}>{val}</div>
              </div>
              <svg style={{marginLeft:"auto",color:"rgba(255,255,255,0.15)"}} width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          ))}
        </div>
      </section>

      <section style={{padding:"80px 40px 120px",background:"#050508",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(200,16,46,0.018) 1px,transparent 1px),linear-gradient(90deg,rgba(200,16,46,0.018) 1px,transparent 1px)",backgroundSize:"80px 80px"}}/>
        <div style={{maxWidth:800,margin:"0 auto",position:"relative"}}>
          <div className="sr" style={{textAlign:"center",marginBottom:52}}>
            <p style={{...SL,marginBottom:14}}>SAVOLLAR</p>
            <h2 style={{fontFamily:"'Bebas Neue',Impact,sans-serif",fontSize:"clamp(2.5rem,5vw,4.5rem)",color:"white",letterSpacing:"0.05em"}}>
              KO'P SO'RALADIGAN<br/><span style={{color:"#C8102E",textShadow:"0 0 20px rgba(200,16,46,0.5)"}}>SAVOLLAR</span>
            </h2>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {FAQS.map((faq,i)=>(
              <div key={i} className="sr" onClick={()=>setOpen(open===i?null:i)}
                style={{background:"linear-gradient(135deg,#111118,#0A0A0F)",border:`1px solid ${open===i?"rgba(200,16,46,0.3)":"rgba(200,16,46,0.08)"}`,borderRadius:12,overflow:"hidden",cursor:"none",transition:"border-color 0.3s",transitionDelay:`${i*60}ms`}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"20px 24px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:16}}>
                    <span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:"0.72rem",color:"#C8102E"}}>{String(i+1).padStart(2,"0")}</span>
                    <h3 style={{color:"white",fontWeight:500,fontSize:"0.95rem"}}>{faq.q}</h3>
                  </div>
                  <span style={{color:"#C8102E",fontSize:"1.4rem",transition:"transform 0.3s",transform:open===i?"rotate(45deg)":"none"}}>+</span>
                </div>
                {open===i&&(
                  <div style={{padding:"0 24px 20px"}}>
                    <div style={{height:1,background:"rgba(200,16,46,0.1)",marginBottom:16}}/>
                    <p style={{color:"#666677",fontSize:"0.87rem",lineHeight:1.75,paddingLeft:48}}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
