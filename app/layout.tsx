import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";

export const metadata: Metadata = {
  title: "Alliance Sec | Red Team Cybersecurity",
  description: "O'rta Osiyoning #1 Red Team kibertahdid ta'lim markazi. Professional penetration testing va ethical hacking kurslari.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz">
      <body>
        <div className="scanlines" />
        <div className="noise" />
        <Cursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
