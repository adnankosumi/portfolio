export default function Skills() {
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
    ];

    return (
        <section id="skills" className="px-8 py-16">
            <h2 className="text-3xl font-bold">
                Skills
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-5 md:grid-cols-3">
                {skills.map((skill) => (
                    <div
                        key={skill}
                        className="rounded-2xl border border-gray-200 bg-white p-6 text-center font-semibold shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-lg"
                    >
                        {skill}
                    </div>
                ))}
            </div>
        </section>
    );
}