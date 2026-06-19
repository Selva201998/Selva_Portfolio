export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative overflow-hidden bg-black">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00f2fe]/5 rounded-full blur-[130px] -z-10"></div>

      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#39ff14] border-b border-[#39ff14]/30 pb-1">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Looking to automate your workflows or build scalable AI systems? <span className="text-[#00f2fe] text-glow-cyan">Let's connect.</span>
          </h2>
        </div>

        {/* Action Card */}
        <div className="glass-card p-8 md:p-12 rounded-3xl max-w-xl mx-auto border border-[#00f2fe]/20 bg-[#07070a]/80 shadow-[0_15px_50px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col gap-6 justify-center items-center">
            
            {/* Email CTA Button */}
            <a
              href="mailto:selvajayelango20@gmail.com"
              className="flex items-center gap-3 px-8 py-4 bg-[#00f2fe] hover:bg-[#00d8e4] text-black font-bold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,242,254,0.5)] w-full justify-center cursor-pointer text-base uppercase tracking-wider"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Email Me
            </a>

            {/* LinkedIn Alternative */}
            <a
              href="https://linkedin.com/in/selvaganapathy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-slate-900/60 hover:bg-[#00f2fe]/5 border border-slate-800 hover:border-[#00f2fe]/50 text-slate-300 hover:text-white font-bold rounded-full transition-all duration-300 hover:scale-105 w-full justify-center"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn Profile
            </a>
          </div>
        </div>

        {/* Availability and Location Footnote */}
        <div className="pt-8 border-t border-slate-900/80 space-y-4">
          <p className="text-slate-400 text-sm font-medium">
            📍 Based in <span className="text-white">Weimar, Germany</span> | Open to Relocation & Remote Work
          </p>
          <p className="text-xs text-slate-600 font-mono">
            &copy; {new Date().getFullYear()} Selva Ganapathy Elangovan. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </div>
    </section>
  );
}

