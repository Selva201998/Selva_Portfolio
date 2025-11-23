export default function Hero() {
    return (
        <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0f172a] to-black">
            {/* Animated Background Elements */}
            <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>

            <div className="text-center z-10 px-4 max-w-4xl mx-auto">
                <div className="mb-6 inline-block px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm animate-fade-in">
                    <span className="text-cyan-400 text-sm font-medium tracking-wider uppercase">AI Automation Specialist</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight animate-fade-in delay-100">
                    <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
                        Automating the
                    </span>
                    <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 text-glow">
                        Future
                    </span>
                </h1>

                <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in delay-200">
                    Building intelligent agents, automated workflows, and data pipelines that transform how businesses operate.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in delay-300">
                    <a
                        href="#projects"
                        className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,188,212,0.4)]"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-8 py-4 border border-slate-700 hover:border-cyan-500/50 text-slate-300 hover:text-white rounded-full transition-all hover:bg-white/5"
                    >
                        Contact Me
                    </a>
                </div>
            </div>
        </section>
    );
}
