import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="py-20 px-8 bg-gray-900 text-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold mb-8 text-teal-400 border-b border-teal-400/30 pb-4">About Me</h2>
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6 text-lg text-gray-300">
                        <p>
                            I am a passionate AI Automation Engineer with a knack for optimizing data systems.
                            My expertise lies in connecting the dots between complex data and actionable insights.
                        </p>
                        <p>
                            With a strong foundation in Python, SQL, and Cloud technologies, I build robust solutions
                            that scale. I love solving problems and constantly learning new technologies.
                        </p>
                    </div>
                    <div className="relative h-64 md:h-80 w-full rounded-2xl overflow-hidden bg-gray-800 border-2 border-teal-500/20 shadow-2xl shadow-teal-500/10">
                        <Image
                            src="/Selva_pic-removebg.png"
                            alt="Selva Jayelango"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
