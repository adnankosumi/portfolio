export default function Projects() {
    const projects = [
        {
            name: "Calculator App",
            image: "/calculator.png",
            description:
                "Nje kalkulator i krijuar me React, JavaScript dhe CSS me dizajn personal dhe funksione praktike.",
            technologies: [
                "React",
                "JavaScript",
                "CSS",
            ],
        },
    ];

    return (
        <section id="projects" className="bg-gray-100 px-8 py-20">
            <div className="mx-auto max-w-6xl">
                <h2 className="text-3xl font-bold">
                    Projects
                </h2>

                <p className="mt-3 max-w-xl text-gray-600">
                    Ky eshte nje nga projektet qe kam krijuar
                    gjate mesimit dhe praktikimit te frontend development.
                </p>

                <div className="mt-8">
                    {projects.map((project) => (
                        <div
                            key={project.name}
                            className="max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-xl"
                        >
                            <img
                                src={project.image}
                                alt={project.name}
                                className="h-64 w-full object-cover transition duration-500 hover:scale-105"
                            />

                            <div className="p-6">
                                <h3 className="text-2xl font-bold">
                                    {project.name}
                                </h3>

                                <p className="mt-3 text-gray-600">
                                    {project.description}
                                </p>

                                <div className="mt-5 flex flex-wrap gap-2">
                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700"
                                        >
                                            {tech}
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