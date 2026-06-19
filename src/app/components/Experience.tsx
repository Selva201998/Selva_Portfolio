export default function Experience() {
  const experiences = [
    {
      role: "AI Automation Developer",
      company: "Saits GmbH",
      period: "Jan 2026 – Present",
      achievements: [
        <>Engineered an end-to-end AI document processing pipeline (n8n, FastAPI, Qdrant), reducing manual processing time by <strong className="text-[#00f2fe] font-bold">70%</strong>.</>
      ]
    },
    {
      role: "AI & Automation Engineer",
      company: "Constancy GmbH",
      period: "Jan 2025 – Dec 2025",
      achievements: [
        <>Automated enterprise CRM pipelines processing <strong className="text-[#00f2fe] font-bold">1,000+ records/day</strong>, saving <strong className="text-[#00f2fe] font-bold">80%</strong> of manual entry time.</>
      ]
    }
  ];

  return (
    <section id="experience" className="py-28 px-6 md:px-12 bg-black relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00f2fe]/5 rounded-full blur-[120px] -z-10"></div>

      <div className="max-w-4xl mx-auto">

        {/* Section header — centered */}
        <div className="text-center mb-20 space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#00f2fe] border-b border-[#00f2fe]/30 pb-1">
            History
          </span>
          <h2 className="text-center text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="text-[#39ff14] text-glow-green">Experience</span>
          </h2>
          <p className="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            A history of deploying intelligent systems and driving efficiency in engineering environments.
          </p>
        </div>

        {/* Centered vertical timeline */}
        <div className="relative flex flex-col gap-10">
          {/* Vertical line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#00f2fe]/40 to-transparent hidden md:block"></div>

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex justify-center">
              {/* Timeline dot */}
              <div className="absolute left-1/2 -translate-x-1/2 top-6 z-10 hidden md:flex items-center justify-center">
                <span className="w-5 h-5 rounded-full bg-[#050508] border-2 border-[#00f2fe] flex items-center justify-center shadow-[0_0_12px_rgba(0,242,254,0.4)]">
                  <span className="w-2 h-2 rounded-full bg-[#39ff14] animate-ping"></span>
                </span>
              </div>

              {/* Card — centered with max-w */}
              <div className="w-full md:w-3/4 glass-card p-6 rounded-2xl border border-slate-800/80 bg-[#07070a]/90 hover:border-[#00f2fe]/30 transition-all duration-300">
                {/* Period badge */}
                <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{exp.role}</h3>
                    <p className="text-[#00f2fe] text-sm font-semibold mt-1">{exp.company}</p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#39ff14] font-mono bg-[#39ff14]/5 border border-[#39ff14]/20 px-3 py-1.5 rounded-full whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Achievements */}
                <ul className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-light list-none">
                  {exp.achievements.map((item, bulletIdx) => (
                    <li key={bulletIdx} className="relative pl-6">
                      <span className="absolute left-0 top-2.5 w-1.5 h-1.5 bg-[#00f2fe] rounded-full"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
