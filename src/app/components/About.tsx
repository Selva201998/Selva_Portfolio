import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-12 bg-[#050508] relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-[#39ff14]/5 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-6xl mx-auto">

        {/* Centered header */}
        <div className="text-center mb-16 space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#00f2fe] border-b border-[#00f2fe]/30 pb-1">
            About Me
          </span>
          <h2 className="text-center text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Bridging the Gap Between{" "}
            <span className="text-[#00f2fe]">Machine Learning</span> and{" "}
            <span className="text-[#39ff14] text-glow-green">Enterprise Automation</span>
          </h2>
        </div>

        {/* Two-column on md+, stacked and centered on mobile */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Profile photo */}
          <div className="flex-shrink-0 flex justify-center w-full md:w-auto">
            <div className="relative w-56 h-56 md:w-72 md:h-72 group">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#00f2fe] to-[#39ff14] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-slate-900 border-2 border-[#00f2fe]/20 group-hover:border-[#00f2fe]/50 shadow-2xl transition-all duration-500 flex items-center justify-center">
                <Image
                  src="/Selva_pic-removebg.png"
                  alt="Selva Ganapathy Elangovan"
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
              {/* Corner accents */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#00f2fe]"></div>
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#39ff14]"></div>
            </div>
          </div>

          {/* Bio + metadata */}
          <div className="flex-1 space-y-8 text-center md:text-left">
            <p className="text-slate-300 text-base md:text-lg leading-relaxed font-light break-words">
              Bridging the Gap Between Machine Learning and Enterprise Automation. Over 3 years of experience transforming manual business processes into intelligent, automated pipelines using Agentic AI, FastAPI, and n8n orchestration. I hold an M.Sc. in Digital Engineering and am fully authorized to work in Germany.
            </p>

            {/* Metadata cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-[#0a0a0f] border border-slate-800 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/10 flex items-center justify-center text-[#00f2fe] flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500 font-medium">Location</p>
                  <p className="text-sm font-semibold text-white">Weimar, Germany</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#0a0a0f] border border-slate-800 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-[#39ff14]/10 flex items-center justify-center text-[#39ff14] flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500 font-medium">Work Authorization</p>
                  <p className="text-sm font-semibold text-white">Authorized in Germany</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-[#0a0a0f] border border-slate-800 rounded-xl sm:col-span-2">
                <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/10 flex items-center justify-center text-[#00f2fe] flex-shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500 font-medium">Education</p>
                  <p className="text-sm font-semibold text-white">M.Sc. in Digital Engineering</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
