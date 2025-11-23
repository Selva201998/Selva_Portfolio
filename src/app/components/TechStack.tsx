export default function TechStack() {
    const techCategories = [
        {
            name: "AI & ML",
            skills: ["OpenAI API", "LangChain", "Hugging Face", "PyTorch", "TensorFlow"]
        },
        {
            name: "Automation",
            skills: ["n8n", "Zapier", "Make", "Airflow", "Selenium"]
        },
        {
            name: "Backend & Data",
            skills: ["Python", "FastAPI", "PostgreSQL", "MongoDB", "Redis"]
        },
        {
            name: "Frontend",
            skills: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"]
        }
    ];

    return (
        <section id="tech-stack" className="py-24 px-8 bg-slate-900/50">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold mb-16 text-center text-white">
                    Technical <span className="text-cyan-400">Arsenal</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {techCategories.map((category, index) => (
                        <div
                            key={category.name}
                            className={`glass p-6 rounded-2xl hover:bg-slate-800/50 transition-all duration-300 animate-fade-in delay-${index * 100}`}
                        >
                            <h3 className="text-xl font-bold mb-6 text-cyan-400 border-b border-slate-700 pb-2">
                                {category.name}
                            </h3>
                            <ul className="space-y-3">
                                {category.skills.map((skill) => (
                                    <li key={skill} className="text-slate-300 flex items-center group">
                                        <span className="w-1.5 h-1.5 bg-slate-600 rounded-full mr-3 group-hover:bg-cyan-400 transition-colors"></span>
                                        <span className="group-hover:text-white transition-colors">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
