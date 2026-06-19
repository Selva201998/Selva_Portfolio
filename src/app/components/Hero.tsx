"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const roles = [
    "AI Engineer",
    "Machine Learning Specialist",
    "AI Automation Engineer"
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[currentRoleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(80);

        if (currentText === fullText) {
          // Pause at full text
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(40);

        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black grid-bg pt-20">
      {/* Background Gradients and Ambient Blurs */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050508]/60 to-[#050508] z-0"></div>
      
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-[#00f2fe]/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#39ff14]/5 rounded-full blur-[140px] animate-pulse delay-1000"></div>

      <div className="text-center z-10 px-6 max-w-4xl mx-auto flex flex-col items-center">
        {/* Pre-heading */}
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00f2fe]/20 bg-[#00f2fe]/5 backdrop-blur-md animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-ping"></span>
          <span className="text-slate-300 text-xs font-semibold uppercase tracking-widest">
            Hello, I'm
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-8xl font-extrabold mb-6 tracking-tight leading-none animate-fade-in-up">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            Selva Ganapathy
          </span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00f2fe] to-blue-500 text-glow-cyan">
            Elangovan
          </span>
        </h1>

        {/* Dynamic Sub-heading with Typewriter effect */}
        <div className="h-10 md:h-12 mb-6 flex items-center justify-center animate-fade-in-up">
          <p className="text-xl md:text-3xl font-bold tracking-wide text-slate-200">
            <span className="text-[#39ff14] text-glow-green">{currentText}</span>
            <span className="ml-1 inline-block w-[3px] h-[20px] md:h-[28px] bg-[#00f2fe] terminal-cursor">|</span>
          </p>
        </div>

        {/* Short Pitch */}
        <p className="text-base md:text-lg text-slate-400 mb-10 max-w-2xl leading-relaxed animate-fade-in-up">
          I build <span className="text-white font-medium">Agentic AI systems</span>, orchestrate complex <span className="text-white font-medium">n8n workflows</span>, and deploy <span className="text-white font-medium">high-performance scalable models</span> that reduce manual enterprise operations by up to <span className="text-[#39ff14] font-semibold">80%</span>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-fade-in-up w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 bg-[#00f2fe] hover:bg-[#00d8e4] text-black font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,242,254,0.5)] text-center cursor-pointer"
          >
            View My Work
          </a>
          <a
            href="/Selva_Ganapathy_Elangovan_Resume.pdf"
            download
            className="w-full sm:w-auto px-8 py-4 border border-slate-700 bg-slate-900/40 hover:border-[#00f2fe]/60 text-slate-300 hover:text-white font-semibold rounded-full transition-all duration-300 hover:bg-[#00f2fe]/5 text-center"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 items-center animate-fade-in-up">
          <a
            href="https://linkedin.com/in/selvaganapathy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#00f2fe] transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a
            href="https://github.com/selvaganapathy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-[#00f2fe] transition-colors duration-300"
            aria-label="GitHub"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </a>
          <a
            href="mailto:selvajayelango20@gmail.com"
            className="text-slate-400 hover:text-[#00f2fe] transition-colors duration-300"
            aria-label="Email"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

