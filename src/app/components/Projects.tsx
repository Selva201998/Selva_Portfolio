"use client";

import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Production-Grade Document Processing System",
      description: "Designed an end-to-end automated ingestion system using an Agentic AI architecture with Human-in-the-Loop approval. Automated invoice routing and database entries from ingestion to archiving.",
      tags: ["n8n", "FastAPI", "Qdrant", "Docker"],
      image: "/images/customer-engagement-real.png",
      category: "Agentic AI & MLOps"
    },
    {
      title: "Multi-Agent Customer Service Voice AI",
      description: "Built automated voice agents integrating real-time speech-to-text models and LLM routing. Synchronized data flows to HubSpot CRM via webhooks, accelerating customer support resolution speeds by 60%.",
      tags: ["Retell AI", "FastAPI", "HubSpot", "Webhooks"],
      image: "/images/customer-engagement.png",
      category: "Voice AI & Integration"
    },
    {
      title: "Deep Learning for Industrial Volume Estimation",
      description: "Master's Thesis research at Bauhaus-Universität Weimar & MFPA. Developed and benchmarked convolutional and feature-based neural networks for automated volume estimation, standardizing model evaluation workflows.",
      tags: ["Computer Vision", "PyTorch", "MLOps"],
      image: "/images/crm-integration.png",
      category: "Computer Vision"
    }
  ];

  return (
    <section id="projects" className="py-28 px-6 md:px-12 relative overflow-hidden bg-slate-950/80">
      {/* Ambient background lights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#00f2fe]/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#39ff14]/5 rounded-full blur-[120px] -z-10 animate-pulse delay-1000"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#00f2fe] border-b border-[#00f2fe]/30 pb-1">
            Projects
          </span>
          <h2 className="text-center text-3xl md:text-5xl font-extrabold text-white tracking-tight">
            Featured <span className="text-[#39ff14] text-glow-green">Projects</span>
          </h2>
          <p className="text-center text-slate-400 text-sm md:text-base max-w-xl mx-auto">
            A showcase of production systems, automation architectures, and deep learning implementations.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full"
            >
              <div>
                {/* Project Image Container */}
                <div className="relative h-56 md:h-64 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-80"></div>
                  
                  {/* Category Tag */}
                  <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#00f2fe] bg-[#050508]/80 backdrop-blur-md border border-[#00f2fe]/30 rounded-full">
                    {project.category}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-6 md:p-8 space-y-4">
                  <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#00f2fe] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light break-words">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Visually Distinct Footer for Tech Stack Tags */}
              <div className="px-6 md:px-8 py-5 bg-[#07070a] border-t border-slate-900 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 text-xs font-mono font-medium text-slate-300 bg-slate-950 border border-slate-800 rounded-md hover:border-[#39ff14]/30 hover:text-white transition-all duration-200 break-words"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

