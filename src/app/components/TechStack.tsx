export default function TechStack() {
  const skills = [
    {
      name: "Python",
      icon: (
        <svg className="w-5 h-5 text-[#00f2fe]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
        </svg>
      )
    },
    {
      name: "Agentic AI",
      icon: (
        <svg className="w-5 h-5 text-[#39ff14]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      name: "RAG Systems",
      icon: (
        <svg className="w-5 h-5 text-[#00f2fe]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      name: "n8n",
      icon: (
        <svg className="w-5 h-5 text-[#39ff14]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 9.172V5L8 4z" />
        </svg>
      )
    },
    {
      name: "FastAPI",
      icon: (
        <svg className="w-5 h-5 text-[#00f2fe]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      name: "PostgreSQL",
      icon: (
        <svg className="w-5 h-5 text-[#39ff14]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      name: "Docker",
      icon: (
        <svg className="w-5 h-5 text-[#00f2fe]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      name: "PyTorch",
      icon: (
        <svg className="w-5 h-5 text-[#39ff14]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.003 9.003 0 1020.945 13H11V3.055z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
        </svg>
      )
    },
    {
      name: "Computer Vision",
      icon: (
        <svg className="w-5 h-5 text-[#00f2fe]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    }
  ];

  return (
    <section id="tech-stack" className="py-28 px-6 md:px-12 bg-[#050508]/80 relative overflow-hidden">
      {/* Visual background element */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#00f2fe]/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#39ff14] border-b border-[#39ff14]/30 pb-1">
            Skills
          </span>
          <h2 className="text-center text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Technical <span className="text-[#00f2fe] text-glow-cyan">Arsenal</span>
          </h2>
          <p className="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            A battle-tested set of tools and technologies engineered to automate business workflows and scale intelligent operations.
          </p>
        </div>

        {/* Cohesive Sleek Glassmorphic Tag Grid */}
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="glass-card flex items-center gap-3 p-6 rounded-2xl border border-slate-800/80 bg-[#07070a]/70 hover:border-[#00f2fe]/40 hover:shadow-[0_0_20px_rgba(0,242,254,0.15)] transition-all duration-300 min-w-0"
            >
              <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center flex-shrink-0">
                {skill.icon}
              </div>
              <span className="text-sm font-bold text-slate-200 tracking-wide break-words overflow-wrap-anywhere">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

