"use client";
import { useState } from "react";
import Image from "next/image";

export default function Projects() {
    const [filter, setFilter] = useState("All");

    const projects = [
        {
            title: "AI-Powered Customer Engagement Agent",
            category: "Automation",
            description: "Comprehensive AI solution managing customer queries, voice interactions, and appointment booking via multiple channels.",
            tags: ["GPT-4o", "n8n", "Whisper API"],
            image: "/images/customer-engagement-real.png"
        },
        {
            title: "Audio Report Summary Generator",
            category: "Automation",
            description: "Automated system that processes meeting audio to generate structured business reports and emails them instantly.",
            tags: ["AssemblyAI", "GPT-4o-mini", "AWS"],
            image: "/images/business-reporting-real.png"
        },
        {
            title: "Real Estate Monitoring System",
            category: "Real Estate",
            description: "Hourly monitoring system to filter new real estate listings, de-duplicate data, and flag owner-direct leads.",
            tags: ["Airtable", "Apify", "Python"],
            image: "/images/real-estate-real.png"
        },
        {
            title: "AI Real Estate CRM",
            category: "Real Estate",
            description: "Specialized CRM for real estate agents to manage leads, schedule visits, and gain predictive insights.",
            tags: ["Lead Scoring", "Predictive Insights", "Automation"],
            image: "/images/real-estate.png"
        },
        {
            title: "AI Logistics Booking System",
            category: "Automation",
            description: "Smart transport management platform for fleet scheduling, cargo booking, and predictive route optimization.",
            tags: ["Fleet Mgmt", "Route Opt", "Tracking"],
            image: "/images/business-reporting.png"
        },
        {
            title: "Intelligent CRM Integration",
            category: "CRM",
            description: "Backend workflows integrating various CRMs with AI agents for intelligent email categorization and task automation.",
            tags: ["Python", "CRM APIs", "AI Agents"],
            image: "/images/crm-integration.png"
        },
        {
            title: "AI Chatbot & Virtual Agent",
            category: "Automation",
            description: "24/7 multilingual support chatbot for websites and apps, capable of automating FAQs and handling complex queries.",
            tags: ["NLP", "Sentiment Analysis", "React"],
            image: "/images/customer-engagement.png"
        },
        {
            title: "Master Thesis: Volume Estimation",
            category: "Research",
            description: "Research on AI-driven non-destructive volume estimation of construction aggregates using 2D shadow image series.",
            tags: ["Computer Vision", "Deep Learning", "3D CNN"],
            image: "/images/crm-integration.png"
        }
    ];

    const categories = ["All", "Real Estate", "Automation", "CRM", "Research"];

    const filteredProjects = filter === "All"
        ? projects
        : projects.filter(p => p.category === filter || (filter === "Automation" && p.category === "CRM"));

    return (
        <section id="projects" className="py-24 px-8 relative overflow-hidden bg-slate-950">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -z-10"></div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-5xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 animate-fade-in">
                        Featured Projects
                    </h2>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-3 animate-fade-in delay-100">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat
                                        ? "bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,188,212,0.4)]"
                                        : "bg-slate-800/50 text-slate-400 hover:bg-slate-700 hover:text-white border border-slate-700"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.title}
                            className="glass rounded-3xl overflow-hidden hover:border-cyan-400/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,188,212,0.15)] group animate-fade-in"
                        >
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80"></div>
                                <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-xs text-cyan-400 font-medium">
                                    {project.category}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 mb-6 text-sm leading-relaxed line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.slice(0, 3).map((tag) => (
                                        <span key={tag} className="px-2.5 py-1 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-md text-xs">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
