import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const firaCode = Fira_Code({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Selva Ganapathy Elangovan | AI & Automation Engineer",
  description: "AI & Automation Engineer based in Weimar, Germany. Specializing in Agentic AI, n8n workflows, scalable RAG architectures, and MLOps.",
  keywords: ["AI Engineer", "Automation Engineer", "n8n", "FastAPI", "Qdrant", "RAG Systems", "Germany Developer"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${firaCode.variable} font-sans antialiased bg-[#050508] text-slate-100 min-h-screen flex flex-col`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}

